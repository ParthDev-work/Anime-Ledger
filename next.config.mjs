/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Serve modern formats first — AVIF then WebP — so the large source JPGs
    // in public/locations are delivered far smaller on desktop.
    formats: ["image/avif", "image/webp"],
    // We only serve our own local placeholder SVGs (no remote/user SVGs).
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
