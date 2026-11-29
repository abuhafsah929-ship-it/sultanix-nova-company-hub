const SITE_ORIGIN = "https://sultanix-nova-company-hub.lovable.app";

export function absoluteSeoUrl(path: string): string {
  return new URL(path, SITE_ORIGIN).toString();
}
