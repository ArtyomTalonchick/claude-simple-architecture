export const searchArticles = async (query: string): Promise<string[]> => {
  const response = await fetch(`/api/articles?query=${encodeURIComponent(query)}`);
  return response.json();
};
