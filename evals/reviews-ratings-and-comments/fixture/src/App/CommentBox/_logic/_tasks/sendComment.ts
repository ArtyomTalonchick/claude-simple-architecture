type CommentRequest = { productId: string; text: string };

const postComment = async ({ productId, text }: CommentRequest) => {
  const response = await fetch(`/api/products/${productId}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  return response.ok;
};

export const sendComment = async (productId: string, text: string) =>
  postComment({ productId, text: text.trim() });
