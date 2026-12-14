import type { NoteFilter } from '../../../../types/noteFilter';

const LABELS: Record<NoteFilter, string> = { all: 'All notes', pinned: 'Pinned' };

export const filterLabel = (filter: NoteFilter) => LABELS[filter];
