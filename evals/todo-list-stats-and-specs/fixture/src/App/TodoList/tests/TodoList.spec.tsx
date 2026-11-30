import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { sampleTodos } from '../../../testing/todoFixtures';
import { useTodosStore } from '../../_stores/useTodosStore';
import { useFilterStore } from '../_stores/useFilterStore';
import { TodoList } from '../TodoList';

const answerWith = (body: unknown) =>
  vi.fn(async () => ({
    ok: true,
    json: async () => body,
  }));

describe('TodoList', () => {
  beforeEach(() => {
    useTodosStore.setState({ todos: sampleTodos });
    useFilterStore.setState({ hidesDone: false });
    vi.stubGlobal('fetch', answerWith(sampleTodos));
  });

  afterEach(() => {
    useTodosStore.setState({ todos: [] });
    useFilterStore.setState({ hidesDone: false });
    vi.unstubAllGlobals();
  });

  it('shows every task of the store', () => {
    render(<TodoList />);

    expect(screen.getAllByRole('checkbox')).toHaveLength(sampleTodos.length);
    expect(screen.getByLabelText('Buy milk')).toBeChecked();
    expect(screen.getByLabelText('Call the plumber')).not.toBeChecked();
  });

  it('asks the server for the tasks once it is shown', async () => {
    useTodosStore.setState({ todos: [] });

    render(<TodoList />);

    expect(fetch).toHaveBeenCalledWith('/api/todos');
    await waitFor(() => expect(screen.getAllByRole('checkbox')).toHaveLength(sampleTodos.length));
  });

  it('hides the done tasks when the store says so', () => {
    useFilterStore.setState({ hidesDone: true });

    render(<TodoList />);

    expect(screen.queryByLabelText('Buy milk')).toBeNull();
    expect(screen.queryByLabelText('Pay the rent')).toBeNull();
    expect(screen.getAllByRole('checkbox')).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'Show done' })).toBeInTheDocument();
  });

  it('switches the filter by its button', () => {
    render(<TodoList />);

    fireEvent.click(screen.getByRole('button', { name: 'Hide done' }));

    expect(useFilterStore.getState().hidesDone).toBe(true);
    expect(screen.getAllByRole('checkbox')).toHaveLength(2);

    fireEvent.click(screen.getByRole('button', { name: 'Show done' }));

    expect(useFilterStore.getState().hidesDone).toBe(false);
    expect(screen.getAllByRole('checkbox')).toHaveLength(sampleTodos.length);
  });

  it('marks a task as done in the store after the server took it', async () => {
    render(<TodoList />);

    fireEvent.click(screen.getByLabelText('Call the plumber'));

    expect(fetch).toHaveBeenCalledWith('/api/todos/t2/toggle', { method: 'POST' });
    await waitFor(() => expect(screen.getByLabelText('Call the plumber')).toBeChecked());
    expect(useTodosStore.getState().todos[1].isDone).toBe(true);
  });

  it('leaves the other tasks as they were', async () => {
    render(<TodoList />);

    fireEvent.click(screen.getByLabelText('Water the plants'));

    await waitFor(() => expect(screen.getByLabelText('Water the plants')).toBeChecked());
    expect(screen.getByLabelText('Buy milk')).toBeChecked();
    expect(screen.getByLabelText('Call the plumber')).not.toBeChecked();
  });
});
