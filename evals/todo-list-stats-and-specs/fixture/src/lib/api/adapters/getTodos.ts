import { request } from '../core/request';

type TodoAnswer = { id: string; title: string; isDone: boolean };

export const getTodos = async (): Promise<TodoAnswer[]> => (await request('/api/todos')).body;
