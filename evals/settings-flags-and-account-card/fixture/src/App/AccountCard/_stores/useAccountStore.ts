import { create } from 'zustand';
import type { Account } from '../../../types/account';

type AccountState = { account: Account | null };

export const useAccountStore = create<AccountState>()(() => ({ account: null }));
