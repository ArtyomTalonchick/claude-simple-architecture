import { DensityPicker } from './DensityPicker/DensityPicker';
import { FeedbackForm } from './FeedbackForm/FeedbackForm';
import { ZoomControl } from './ZoomControl/ZoomControl';

export const App = () => (
  <main>
    <ZoomControl />
    <DensityPicker />
    <FeedbackForm />
  </main>
);
