import { create } from 'zustand';

export type Message = { id: string; title: string; isRead: boolean };

type MessagesState = { folder: string; messages: Message[] };

export const useMessagesStore = create<MessagesState>()(() => ({ folder: 'inbox', messages: [] }));

export const useHasUnread = () => useMessagesStore((state) => state.messages.some((message) => !message.isRead));
