import { Toaster } from '../ui-kit/Toaster/Toaster';
import { Greeting } from './Greeting/Greeting';
import { HelpPanel } from './HelpPanel/HelpPanel';
import { NoticeCount } from './NoticeCount/NoticeCount';
import { SignUpForm } from './SignUpForm/SignUpForm';

export const App = () => (
  <main>
    <Greeting />
    <SignUpForm />
    <HelpPanel />
    <NoticeCount />
    <Toaster />
  </main>
);
