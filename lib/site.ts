/**
 * Central site configuration.
 *
 * SITE_URL is the canonical production origin — every canonical tag,
 * sitemap entry, robots.txt line and OG URL derives from this one constant.
 * Custom domain connected 2026-12-10 (apex is primary; www redirects to it).
 */

export const SITE_URL = "https://thewingdingstranslator.site";

// Contact inbox (Ahsan's Gmail, set 2026-10-20)
export const CONTACT_EMAIL = "malikahsan.media@gmail.com";

export const SITE_NAME = "Wingdings Translator";
export const SITE_TAGLINE = "Convert English to Wingdings symbols instantly — free online Wingdings translator, generator and symbol chart. No sign-up.";
export const SITE_LOCALE = "en_US";
export const SITE_AUTHOR = SITE_NAME;

export const OG_IMAGE_PATH = "/og-image.jpg";

/**
 * Complete Open Graph block for a subpage. Next.js overwrites nested metadata
 * (openGraph) wholesale per segment, so a page that needs its own og:url must
 * supply the full block — this keeps og:title/description/images identical to
 * the layout defaults and varies only the URL.
 */
export function pageOpenGraph(url: string) {
  return {
    type: "website" as const,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — English to Wingdings Converter`,
    description: SITE_TAGLINE,
    url,
    images: [{ url: OG_IMAGE_PATH, width: 1200, height: 630, alt: SITE_NAME }],
  };
}
