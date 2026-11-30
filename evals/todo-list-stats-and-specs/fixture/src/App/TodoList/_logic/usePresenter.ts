import { useEffect } from 'react';
import { useTodosStore } from '../../_stores/useTodosStore';
import { useFilterStore } from '../_stores/useFilterStore';
import { loadTodos } from './_tasks/loadTodos';
import { toggleTodo } from './_tasks/toggleTodo';
import { toggleDoneFilter } from './toggleDoneFilter';

export const usePresenter = () => {
  const todos = useTodosStore((state) => state.todos);
  const hidesDone = useFilterStore((state) => state.hidesDone);
  useEffect(() => {
    loadTodos();
  }, []);
  const rows = hidesDone ? todos.filter((todo) => !todo.isDone) : todos;
  return {
    filterLabel: hidesDone ? 'Show done' : 'Hide done',
    rows,
    toggleFilter: toggleDoneFilter,
    toggle: toggleTodo,
  };
};
