import { z } from 'zod';

export const COMMENT_MAX_LENGTH = 280;

export const commentSchema = z.string().trim().min(1).max(COMMENT_MAX_LENGTH);
