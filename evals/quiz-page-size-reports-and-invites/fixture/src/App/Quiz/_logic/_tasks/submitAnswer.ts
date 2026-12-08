import { postAnswer } from '../../../../lib/api';

const normalizeAnswer = (answer: string) => answer.trim().toLowerCase();

const buildRequestParams = (questionId: string, answer: string) => ({
  questionId,
  answer: normalizeAnswer(answer),
});

export const submitAnswer = async (questionId: string, answer: string) => {
  await postAnswer(buildRequestParams(questionId, answer));
};
