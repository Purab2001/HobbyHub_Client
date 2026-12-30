import { useEffect, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { getSocket } from '../lib/socket';
import { useAuth } from './useAuth';

// Keeps the connection open while signed in and reloads what each update touches.
export const useLiveUpdates = () => {
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const uid = user?.uid;

    useEffect(() => {
        if (!uid) return undefined;
        const socket = getSocket();
        const reload = (key) => queryClient.invalidateQueries({ queryKey: key });
        let connectedBefore = false;

        const handlers = {
            // The server closes connections now and then, so catch up after each.
            connect: () => {
                if (connectedBefore) {
                    ['messages', 'events', 'notifications'].forEach((key) => reload([key]));
                }
                connectedBefore = true;
            },
            'messages:changed': ({ room }) => reload(['messages', ...room.split(':')]),
            'event:changed': () => reload(['events']),
            'notifications:changed': () => reload(['notifications']),
            'membership:changed': () => {
                reload(['groups']);
                reload(['events']);
            },
        };

        Object.entries(handlers).forEach(([name, fn]) => socket.on(name, fn));
        socket.connect();
        return () => {
            Object.entries(handlers).forEach(([name, fn]) => socket.off(name, fn));
            socket.disconnect();
        };
    }, [uid, queryClient]);
};

// Two parts of a page can watch the same room; leave only when both are gone.
const watchers = new Map();

// Joins one group's or event's live room and reports who is typing in it.
export const useRoom = (type, id) => {
    const [typing, setTyping] = useState(null);
    const lastSent = useRef(0);

    useEffect(() => {
        const socket = getSocket();
        const target = { type, id };
        const room = `${type}:${id}`;
        watchers.set(room, (watchers.get(room) || 0) + 1);
        let timer;
        const join = () => socket.emit('join', target);
        const onTyping = ({ room: from, name }) => {
            if (from !== room) return;
            setTyping(name);
            clearTimeout(timer);
            timer = setTimeout(() => setTyping(null), 2500);
        };

        socket.on('connect', join);
        socket.on('typing', onTyping);
        if (socket.connected) join();
        return () => {
            clearTimeout(timer);
            socket.off('connect', join);
            socket.off('typing', onTyping);
            watchers.set(room, watchers.get(room) - 1);
            if (!watchers.get(room) && socket.connected) socket.emit('leave', target);
        };
    }, [type, id]);

    const sendTyping = () => {
        if (Date.now() - lastSent.current < 2000) return;
        lastSent.current = Date.now();
        getSocket().emit('typing', { type, id });
    };

    return { typing, sendTyping };
};
