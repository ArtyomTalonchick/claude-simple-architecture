import { create } from 'zustand';

type Toast = { id: number; text: string };

type ToastsState = { toasts: Toast[] };

export const useToastsStore = create<ToastsState>()(() => ({ toasts: [] }));
