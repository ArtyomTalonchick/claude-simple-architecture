import { getCities } from '../../../../lib/api';
import { useCitiesStore } from '../../_stores/useCitiesStore';

export const searchCities = async (query: string) => {
  const cities = await getCities(query);
  useCitiesStore.setState({ cities });
};
