import { useState, type ChangeEvent } from 'react';
import { COMMENT_MAX_LENGTH, commentSchema } from './commentSchema';

export const usePresenter = () => {
  const [comment, setComment] = useState('');
  const onChange = (event: ChangeEvent<HTMLTextAreaElement>) => setComment(event.target.value);
  return {
    comment,
    hint: `Up to ${COMMENT_MAX_LENGTH} characters`,
    isValid: commentSchema.safeParse(comment).success,
    onChange,
  };
};
