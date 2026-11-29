export const loadArticles = async (section: string): Promise<string[]> => {
  const response = await fetch(`/api/articles?section=${section}`);
  return response.json();
};
