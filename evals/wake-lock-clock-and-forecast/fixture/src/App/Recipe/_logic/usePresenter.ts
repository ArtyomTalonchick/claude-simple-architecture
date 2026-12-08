import { useWakeLock } from '../../../lib/wakeLock';
import { shareRecipe } from './_tasks/shareRecipe';

const STEPS = ['Boil the water', 'Add the pasta', 'Cook it for ten minutes'];

export const usePresenter = () => {
  useWakeLock();
  return { steps: STEPS, share: shareRecipe };
};
