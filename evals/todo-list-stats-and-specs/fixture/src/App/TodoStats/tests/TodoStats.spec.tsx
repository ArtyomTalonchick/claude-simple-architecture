import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { sampleTodos } from '../../../testing/todoFixtures';
import { useTodosStore } from '../../_stores/useTodosStore';
import { TodoStats } from '../TodoStats';

describe('TodoStats', () => {
  afterEach(() => {
    useTodosStore.setState({ todos: [] });
  });

  it('counts the done tasks of the store', () => {
    useTodosStore.setState({ todos: sampleTodos });

    render(<TodoStats />);

    expect(screen.getByText('2 of 4 tasks done')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '50');
  });

  it('names one task in the singular', () => {
    useTodosStore.setState({ todos: sampleTodos.slice(0, 1) });

    render(<TodoStats />);

    expect(screen.getByText('1 of 1 task done')).toBeInTheDocument();
  });
});
