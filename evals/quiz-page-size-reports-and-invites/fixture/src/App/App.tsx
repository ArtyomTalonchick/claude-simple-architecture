import { InviteForm } from './InviteForm/InviteForm';
import { PageSizePicker } from './PageSizePicker/PageSizePicker';
import { Quiz } from './Quiz/Quiz';
import { ReportList } from './ReportList/ReportList';

export const App = () => (
  <main>
    <Quiz />
    <PageSizePicker />
    <ReportList />
    <InviteForm />
  </main>
);
