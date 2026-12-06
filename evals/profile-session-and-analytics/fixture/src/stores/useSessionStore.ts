import { create } from 'zustand';

type SessionState = { userId: string | null; accessToken: string | null; refreshToken: string | null };

export const useSessionStore = create<SessionState>()(() => ({
  userId: null,
  accessToken: null,
  refreshToken: null,
}));
