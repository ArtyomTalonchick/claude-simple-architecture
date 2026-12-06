import { create } from 'zustand';
import type { User } from '../../types/user';

type SessionState = { user: User | null };

export const useSessionStore = create<SessionState>()(() => ({ user: null }));
