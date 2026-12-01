export class NotFoundError extends Error {
  constructor(what: string) {
    super(`Not found: ${what}`);
  }
}
