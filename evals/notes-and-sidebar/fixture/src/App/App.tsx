import { ExportButton } from './ExportButton/ExportButton';
import { NoteFilters } from './NoteFilters/NoteFilters';
import { NoteList } from './NoteList/NoteList';
import { ReloadButton } from './ReloadButton/ReloadButton';
import { Sidebar } from './Sidebar/Sidebar';
import { SidebarToggle } from './SidebarToggle/SidebarToggle';

export const App = () => (
  <main>
    <SidebarToggle />
    <Sidebar />
    <NoteFilters />
    <NoteList />
    <ReloadButton />
    <ExportButton />
  </main>
);
