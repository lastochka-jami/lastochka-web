const mediaOrigin = 'https://lastochki.store';
const mediaPathPrefix = '/storage/';

export const storefrontMediaPattern = {
  protocol: 'https',
  hostname: new URL(mediaOrigin).hostname,
  port: '',
  pathname: `${mediaPathPrefix}**`,
} as const;

/** Only pass local or approved storefront media into next/image. */
export function imageSource(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const source = value.trim();
  if (source.startsWith('/') && !source.startsWith('//') && !source.includes('\\')) return source;
  try {
    const url = new URL(source);
    if (url.origin === mediaOrigin && !url.username && !url.password &&
        url.pathname.startsWith(mediaPathPrefix)) {
      return source;
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export function imageCandidates(src?: string | null, sources: string[] = []): string[] {
  return [...new Set([src, ...sources].map(imageSource).filter((source): source is string => !!source))];
}
