export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://makhanaphool.com";

/** Prefix a public asset path with the deployment base path. */
export function asset(path: string) {
  return `${BASE_PATH}${path}`;
}
