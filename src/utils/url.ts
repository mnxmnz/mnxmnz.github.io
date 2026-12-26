export function toAbsoluteUrl(path: string): string {
  const { href } = new URL(path, import.meta.env.SITE);

  return href;
}
