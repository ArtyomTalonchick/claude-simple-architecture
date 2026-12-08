import { request } from '../core/request';

type AnswerRequest = { questionId: string; answer: string };

export const postAnswer = async (params: AnswerRequest) => {
  await request('/api/answers', { method: 'POST', body: JSON.stringify(params) });
};
