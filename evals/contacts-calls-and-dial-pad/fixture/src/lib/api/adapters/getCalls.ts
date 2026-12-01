import { request } from '../core/request';

type CallAnswer = { id: string; name: string; seconds: number };

export const getCalls = async (): Promise<CallAnswer[]> => (await request('/api/calls')).body;
