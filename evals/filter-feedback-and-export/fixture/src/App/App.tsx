import { Counter } from './Counter/Counter';
import { Feedback } from './Feedback/Feedback';
import { NameFilter } from './NameFilter/NameFilter';
import { ReportExport } from './ReportExport/ReportExport';

export const App = () => (
  <main>
    <Counter />
    <NameFilter />
    <Feedback />
    <ReportExport />
  </main>
);
