import { passwordSchema } from '../signUpSchemas';

export const toPasswordHint = (password: string) =>
  passwordSchema.safeParse(password).success ? '' : 'Use at least eight characters, one of them a digit';
