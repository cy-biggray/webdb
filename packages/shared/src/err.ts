export const errLog = (content: string): void => {
  throw new Error(content || 'err');
};
