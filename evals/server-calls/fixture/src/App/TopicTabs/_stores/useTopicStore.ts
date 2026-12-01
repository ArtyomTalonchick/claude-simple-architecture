import { create } from 'zustand';

type TopicState = { topic: string; posts: string[] };

export const useTopicStore = create<TopicState>()(() => ({ topic: 'news', posts: [] }));
