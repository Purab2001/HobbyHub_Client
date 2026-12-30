import { io } from 'socket.io-client';
import { auth } from '../firebase/firebase.init';

// One connection for the whole app. Only WebSockets: long polling would need
// every request to reach the same server instance.
let socket;

export const getSocket = () => {
    socket ||= io(import.meta.env.VITE_API_URL, {
        autoConnect: false,
        transports: ['websocket'],
        // Runs on every reconnect, so the token is always current.
        auth: async (send) => send({ token: await auth.currentUser?.getIdToken() }),
    });
    return socket;
};
