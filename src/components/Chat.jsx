import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { toast } from 'react-toastify';
import Avatar from './Avatar';
import ReportButton from './ReportButton';
import ErrorMessage from '../ui/ErrorMessage';
import showAlert from '../ui/Alert';
import { useAuth } from '../hooks/useAuth';
import { useRoom } from '../hooks/useRealtime';
import { useDeleteMessage, useMessages, useSendMessage } from '../hooks/useMessages';

const time = (value) =>
    new Date(value).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

// The conversation of one group or one event. canModerate is true for owners and moderators.
const Chat = ({ type, id, canModerate }) => {
    const { user } = useAuth();
    const { data, isPending, error, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } = useMessages(type, id);
    const send = useSendMessage(type, id);
    const remove = useDeleteMessage(type, id);
    const { typing, sendTyping } = useRoom(type, id);
    const [text, setText] = useState('');
    const list = useRef(null);

    // Pages arrive newest first; show them oldest to newest.
    const messages = data ? [...data.pages].reverse().flatMap((page) => page.items) : [];
    const newest = messages.at(-1)?._id;

    useEffect(() => {
        if (list.current) list.current.scrollTop = list.current.scrollHeight;
    }, [newest]);

    if (isPending) return <p className="text-center py-8">Loading messages...</p>;
    if (error) return <ErrorMessage error={error} onRetry={refetch} />;

    const submit = (e) => {
        e.preventDefault();
        if (!text.trim() || send.isPending) return;
        const sent = text;
        send.mutate(sent, {
            // Keeps anything typed while the message was being sent.
            onSuccess: () => setText((current) => (current === sent ? '' : current)),
            onError: (err) => toast.error(err.fields?.text || err.message),
        });
    };

    const confirmDelete = (message) =>
        showAlert({
            title: 'Delete message',
            text: 'This message will be removed for everyone.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Delete',
            onConfirm: () => remove.mutate(message._id, { onError: (err) => toast.error(err.message) }),
        });

    return (
        <div>
            <div ref={list} className="max-h-96 overflow-y-auto pr-2" aria-live="polite">
                {hasNextPage && (
                    <button className="btn btn-xs btn-ghost w-full" disabled={isFetchingNextPage} onClick={() => fetchNextPage()}>
                        Show earlier messages
                    </button>
                )}
                {messages.length === 0 && <p className="text-center py-8 opacity-70">No messages yet. Say hello.</p>}
                {messages.map((message) => {
                    const mine = message.uid === user.uid;
                    return (
                        <div key={message._id} className={`chat ${mine ? 'chat-end' : 'chat-start'}`}>
                            <div className="chat-image">
                                <Avatar name={message.name} photo={message.photo} size="w-9 h-9" />
                            </div>
                            <div className="chat-header">
                                <Link to={`/u/${message.uid}`} className="font-medium">{message.name}</Link>
                                <time className="text-base-content/70">{time(message.createdAt)}</time>
                            </div>
                            <div className={`chat-bubble whitespace-pre-line break-words ${mine ? 'chat-bubble-primary' : ''}`}>
                                {message.deleted ? <span className="italic">Message deleted</span> : message.text}
                            </div>
                            {!message.deleted && (
                                <div className="chat-footer flex gap-3">
                                    {(canModerate || mine) && (
                                        <button className="link text-xs text-base-content/70" onClick={() => confirmDelete(message)}>
                                            Delete
                                        </button>
                                    )}
                                    {!mine && <ReportButton targetType="message" targetId={message._id} />}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <p className="h-5 text-xs text-base-content/70 my-1">{typing && `${typing} is typing...`}</p>
            <form onSubmit={submit} className="join w-full">
                <input
                    className="input join-item grow"
                    aria-label="Message"
                    placeholder="Write a message"
                    maxLength={1000}
                    value={text}
                    onChange={(e) => {
                        setText(e.target.value);
                        sendTyping();
                    }}
                />
                <button className="btn btn-primary join-item" disabled={!text.trim() || send.isPending}>Send</button>
            </form>
        </div>
    );
};

export default Chat;
