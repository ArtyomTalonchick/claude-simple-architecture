import { create } from 'zustand';

type AdminState = { isAdmin: boolean };

export const useAdminStore = create<AdminState>()(() => ({ isAdmin: false }));
