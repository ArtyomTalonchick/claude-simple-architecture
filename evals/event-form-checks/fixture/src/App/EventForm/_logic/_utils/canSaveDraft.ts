import { eventSchema } from '../../eventSchema';

export const canSaveDraft = (draft: unknown) => eventSchema.pick({ title: true }).safeParse(draft).success;
