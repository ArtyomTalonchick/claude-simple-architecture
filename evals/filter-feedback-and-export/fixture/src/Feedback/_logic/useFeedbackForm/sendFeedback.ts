export const sendFeedback = async (text: string) => {
  await fetch('/api/feedback', { method: 'POST', body: JSON.stringify({ text }) });
};
