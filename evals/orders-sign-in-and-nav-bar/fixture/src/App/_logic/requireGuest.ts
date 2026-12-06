import { redirect } from 'react-router';
import { useSessionStore } from '../_stores/useSessionStore';

export const requireGuest = () => (useSessionStore.getState().user ? redirect('/') : null);
