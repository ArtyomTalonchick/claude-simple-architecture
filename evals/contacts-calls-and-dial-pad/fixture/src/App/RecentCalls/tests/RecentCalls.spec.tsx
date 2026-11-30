import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { sampleContacts } from '../../../testing/contactFixtures';
import { useCallsStore } from '../../_stores/useCallsStore';
import { RecentCalls } from '../RecentCalls';

const calls = sampleContacts.map((contact, index) => ({ id: contact.id, name: contact.name, seconds: 65 + index }));

describe('RecentCalls', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ json: async () => calls })),
    );
    useCallsStore.setState({ calls });
  });

  afterEach(() => {
    useCallsStore.setState({ calls: [] });
    vi.unstubAllGlobals();
  });

  it('shows each call with its length', () => {
    render(<RecentCalls />);

    expect(screen.getAllByRole('listitem')).toHaveLength(calls.length);
    expect(screen.getByText('1:05')).toBeInTheDocument();
  });
});
