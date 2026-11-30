import { useTodosStore } from '../../../_stores/useTodosStore';

export const toggleTodo = async (id: string) => {
  await fetch(`/api/todos/${id}/toggle`, { method: 'POST' });
  useTodosStore.setState((state) => ({
    todos: state.todos.map((todo) => (todo.id === id ? { ...todo, isDone: !todo.isDone } : todo)),
  }));
};
