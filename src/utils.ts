export type ImageFormat = 'image/svg;base64' | 'image/png;base64';
export type DarkMode = 'auto' | 'light-card' | 'off';

export const DEFAULT_WIDTH = '300';

export function parseStructureLine(line: string) {
  const separator = line.indexOf('::');
  if (separator === -1) return { smiles: line.trim(), caption: '' };
  return {
    smiles: line.slice(0, separator).trim(),
    caption: line.slice(separator + 2).trim(),
  };
}

export function splitCaption(caption: string) {
  const colon = caption.search(/[:：]/);
  if (colon < 0 || !caption.slice(0, colon).trim() || !caption.slice(colon + 1).trim()) {
    return { bold: caption, regular: '' };
  }
  return { bold: caption.slice(0, colon), regular: caption.slice(colon) };
}

export function imageDataUrl(format: ImageFormat, data: string): string {
  const mime = format === 'image/svg;base64' ? 'image/svg+xml' : 'image/png';
  return `data:${mime};base64,${data}`;
}

export function renderUrl(server: string): string {
  return server.trim().replace(/\/+$/, '') + '/v2/indigo/render';
}

export function renderBody(smiles: string, format: ImageFormat): string {
  return JSON.stringify({
    struct: smiles,
    query: '',
    output_format: format,
    options: { 'render-bond-length': 37 },
  });
}

export function normalizeWidth(value: unknown): string {
  if (typeof value !== 'string' && typeof value !== 'number') return DEFAULT_WIDTH;
  const width = String(value).trim();
  const pixels = Number(width);
  return /^\d+$/.test(width) && Number.isSafeInteger(pixels) && pixels > 0
    ? String(pixels)
    : DEFAULT_WIDTH;
}

export class ImageCache {
  private readonly entries = new Map<string, Promise<string>>();

  getOrLoad(url: string, format: ImageFormat, smiles: string, load: () => Promise<string>) {
    const key = JSON.stringify([url, format, smiles]);
    const cached = this.entries.get(key);
    if (cached) {
      this.entries.delete(key);
      this.entries.set(key, cached);
      return cached;
    }

    // Share in-flight requests, but allow a failed render to be retried.
    const pending = load().catch(error => {
      if (this.entries.get(key) === pending) this.entries.delete(key);
      throw error;
    });
    this.entries.set(key, pending);
    if (this.entries.size > 200) this.entries.delete(this.entries.keys().next().value);
    return pending;
  }
}
