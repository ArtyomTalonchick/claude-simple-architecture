import type { SignInBody } from '../../../../../shared/signInSchema';
import { postSession } from '../../../../lib/accounts';

export const signIn = (body: SignInBody) => postSession(body);
