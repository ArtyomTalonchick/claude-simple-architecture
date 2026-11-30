import { useCitiesStore } from '../../_stores/useCitiesStore';

export const searchCities = async (query: string) => {
  const response = await fetch(`/api/cities?query=${encodeURIComponent(query)}`);
  const cities: string[] = await response.json();
  useCitiesStore.setState({ cities });
};
