import { TodoList } from './TodoList/TodoList';
import { TodoStats } from './TodoStats/TodoStats';

export const App = () => (
  <main>
    <h1>Tasks</h1>
    <TodoList />
    <TodoStats />
  </main>
);
