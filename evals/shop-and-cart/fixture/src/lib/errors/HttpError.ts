export class HttpError extends Error {
  status: number;

  constructor(status: number) {
    super(`The request failed with the status ${status}`);
    this.status = status;
  }
}
