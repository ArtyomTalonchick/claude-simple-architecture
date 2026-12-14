import { countTags } from './_utils/countTags/countTags';

const LABELS = ['fantasy, classics', 'classics, poetry', 'fantasy'];

export const usePresenter = () => ({ tags: countTags(LABELS) });
