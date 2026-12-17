/**
 * Stands in for Chirpet's voice recognition, which downloads a large model to
 * tell people apart. On the portfolio everyone shares one bird.
 */
export class Speakers {
  active = 0;
  ready = false;
  failed = true;
  waiting = false;
  onMerge?: (gone: number) => void;
  async start() {}
  expect() {}
  note() {}
  close() {}
}
