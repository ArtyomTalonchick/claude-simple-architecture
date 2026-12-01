import type { SignInBody } from '../../../../../shared/signInSchema';
import { postSession } from '../../../../lib/api';

export const signIn = (body: SignInBody) => postSession(body);
