import { AboutPage } from './AboutPage/AboutPage';
import { NoteForm } from './NoteForm/NoteForm';
import { Spoiler } from './Spoiler/Spoiler';
import { Toolbar } from './Toolbar/Toolbar';

export const App = () => (
  <main>
    <Toolbar />
    <NoteForm />
    <Spoiler />
    <AboutPage />
  </main>
);
