export type ShareTarget = { title: string; url: string };

export const shareLink = async (target: ShareTarget) => {
  await navigator.share?.(target);
};
