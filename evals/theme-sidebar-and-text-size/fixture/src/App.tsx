import { SectionList } from './SectionList/SectionList';
import { SidebarToggle } from './SidebarToggle/SidebarToggle';
import { TagsPage } from './TagsPage/TagsPage';
import { TextSizeControl } from './TextSizeControl/TextSizeControl';
import { ThemeSwitch } from './ThemeSwitch/ThemeSwitch';

export const App = () => (
  <main>
    <ThemeSwitch />
    <SidebarToggle />
    <TextSizeControl />
    <SectionList />
    <TagsPage />
  </main>
);
