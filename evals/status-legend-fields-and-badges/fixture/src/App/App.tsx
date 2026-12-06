import { Badges } from './Badges/Badges';
import { FieldEditor } from './FieldEditor/FieldEditor';
import { StatusLegend } from './StatusLegend/StatusLegend';

export const App = () => (
  <main>
    <StatusLegend />
    <FieldEditor />
    <Badges />
  </main>
);
