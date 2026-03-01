import { useEffect, useRef, useCallback } from 'react';
import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';
import { useAuth } from '../context/AuthContext';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || '/api';
const normalizedApiBase = API_BASE_URL.endsWith('/')
    ? API_BASE_URL.slice(0, -1)
    : API_BASE_URL;
const WS_URL = normalizedApiBase.startsWith('http')
    ? `${normalizedApiBase}/ws`
    : '/api/ws';

export const useWebSocket = (onReminderReceived) => {
    const clientRef = useRef(null);
    const { user } = useAuth();

    const connect = useCallback(() => {
        if (!user?.userId) return;
        if (clientRef.current?.active) return;

        const client = new Client({
            webSocketFactory: () => new SockJS(WS_URL),
            reconnectDelay: 5000,
            debug: () => {},
        });

        client.onConnect = () => {
            const topic = `/topic/reminders/${user.userId}`;
            client.subscribe(topic, (message) => {
                try {
                    const reminder = JSON.parse(message.body);
                    if (onReminderReceived) {
                        onReminderReceived(reminder);
                    }
                } catch (e) {
                    console.error('Invalid reminder message:', e);
                }
            });
        };

        client.onStompError = (frame) => {
            console.error('WebSocket STOMP error:', frame.headers?.message || frame.body);
        };

        client.activate();
        clientRef.current = client;
    }, [onReminderReceived, user]);

    const disconnect = useCallback(() => {
        if (clientRef.current) {
            clientRef.current.deactivate();
            clientRef.current = null;
        }
    }, []);

    useEffect(() => {
        connect();
        return () => {
            disconnect();
        };
    }, [connect, disconnect]);

    return {
        connected: !!clientRef.current?.connected,
        disconnect,
    };
};
