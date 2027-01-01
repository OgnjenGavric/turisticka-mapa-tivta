/**
 * Returns the WebP sibling URL for bundled local JPG map/spot assets,
 * or null if the path does not match a local JPG asset.
 */
export function toWebpUrl(src: string): string | null {
  if (src.startsWith('/assets/') && src.endsWith('.jpg')) {
    return `${src.slice(0, -4)}.webp`;
  }
  return null;
}
