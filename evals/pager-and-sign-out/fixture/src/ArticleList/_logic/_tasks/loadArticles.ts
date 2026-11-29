export const loadArticles = async (): Promise<string[]> => {
  const response = await fetch('/api/articles');
  return response.json();
};
