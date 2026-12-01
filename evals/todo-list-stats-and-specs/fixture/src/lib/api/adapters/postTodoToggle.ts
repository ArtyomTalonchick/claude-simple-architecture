import { request } from '../core/request';

export const postTodoToggle = async (id: string) => {
  await request(`/api/todos/${id}/toggle`, { method: 'POST' });
};
