/** URL publique du site. Sur Netlify, `URL` est fournie automatiquement au build. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.URL ??
  "http://localhost:3000"
).replace(/\/$/, "");
