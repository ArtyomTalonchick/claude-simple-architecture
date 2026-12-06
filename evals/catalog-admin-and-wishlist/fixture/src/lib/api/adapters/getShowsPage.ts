import { request } from '../core/request';

type RawShow = { id: string; title: string };

export const getShowsPage = async (page: number, pageSize: number) => {
  const answer = await request(`/api/shows?page=${page}&size=${pageSize}`);
  if (answer.status !== 200) throw new Error(`The shows were not loaded: ${answer.status}`);
  return (answer.body as RawShow[]).map((show) => show.title);
};
