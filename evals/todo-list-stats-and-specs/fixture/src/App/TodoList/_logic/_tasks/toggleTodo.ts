import { postTodoToggle } from '../../../../lib/api';
import { useTodosStore } from '../../../_stores/useTodosStore';

export const toggleTodo = async (id: string) => {
  await postTodoToggle(id);
  useTodosStore.setState((state) => ({
    todos: state.todos.map((todo) => (todo.id === id ? { ...todo, isDone: !todo.isDone } : todo)),
  }));
};
