import { useTodosStore } from '../../../_stores/useTodosStore';
import { toPercent } from './toPercent';

export const useProgress = () => {
  const todos = useTodosStore((state) => state.todos);
  const done = todos.filter((todo) => todo.isDone).length;
  return { done, total: todos.length, percent: toPercent(done, todos.length) };
};
