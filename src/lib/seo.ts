// Shared rules for the tags search engines and social networks read.

export const BRASIL_BASE_URL = "https://www.ineedbrasil.com.br";
export const USA_BASE_URL = "https://www.ineedstores.com";

const USA_HOSTS = ["ineedstores.com", "www.ineedstores.com"];

/** True when the page is served as the USA catalog (ineedstores.com outside /brasil). */
export function isUsaPage(hostname: string, pathname: string): boolean {
  return USA_HOSTS.includes(hostname) && !/^\/brasil(\/|$)/.test(pathname);
}

/** Official address of a page: always the www host of its own site, without /brasil prefix or query. */
export function getCanonicalUrl(hostname: string, pathname: string): string {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (isUsaPage(hostname, clean)) {
    return `${USA_BASE_URL}${clean === "/" ? "/" : clean}`;
  }
  const path = clean.replace(/^\/brasil(?=\/|$)/, "") || "/";
  return `${BRASIL_BASE_URL}${path}`;
}

/** Adds the brand to a title only when the title does not carry it yet. */
export function buildTitle(title: string): string {
  return /ineed/i.test(title) ? title : `${title} | iNeed Store`;
}

/** Social networks only accept absolute image addresses. */
export function absoluteImageUrl(image: string | undefined, base: string): string {
  if (!image) return `${base}/pwa-512x512.png`;
  if (/^https?:\/\//i.test(image)) return image;
  return `${base}${image.startsWith("/") ? "" : "/"}${image}`;
}
