import { getTodos } from '../../../../lib/api';
import { useTodosStore } from '../../../_stores/useTodosStore';

export const loadTodos = async () => {
  const todos = await getTodos();
  useTodosStore.setState({ todos });
};
