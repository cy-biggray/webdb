export default class CollectionWorker {
  onmessage: ((event: MessageEvent) => void) | null = null;
  onerror: ((event: ErrorEvent) => void) | null = null;

  postMessage(data: unknown) {
    this.onmessage?.({ data } as MessageEvent);
  }

  terminate() {
    this.onmessage = null;
    this.onerror = null;
  }
}
