import { useTodosStore, type Todo } from '../../../_stores/useTodosStore';

export const loadTodos = async () => {
  const response = await fetch('/api/todos');
  const todos: Todo[] = await response.json();
  useTodosStore.setState({ todos });
};
