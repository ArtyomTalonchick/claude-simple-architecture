import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { sampleContacts } from '../../../testing/contactFixtures';
import { ContactList } from '../ContactList';

describe('ContactList', () => {
  it('shows every contact before a search', () => {
    render(<ContactList />);

    expect(screen.getAllByRole('listitem')).toHaveLength(sampleContacts.length);
  });

  it('keeps the contacts whose name holds the typed text', () => {
    render(<ContactList />);

    fireEvent.change(screen.getByRole('searchbox'), { target: { value: ' berg' } });

    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByText(sampleContacts[0].name, { exact: false })).toBeInTheDocument();
  });
});
