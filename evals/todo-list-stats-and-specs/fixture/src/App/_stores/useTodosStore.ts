import { create } from 'zustand';

export type Todo = { id: string; title: string; isDone: boolean };

type TodosState = { todos: Todo[] };

export const useTodosStore = create<TodosState>()(() => ({ todos: [] }));
