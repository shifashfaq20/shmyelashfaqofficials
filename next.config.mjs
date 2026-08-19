/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Builds the site as a plain folder of HTML/CSS/JS in `out/`, so it can be
  // uploaded to any host — Netlify, Vercel, cPanel, Hostinger, S3 — with no
  // server, no Node and no build step on their side.
  output: 'export',

  // Produces /book/index.html rather than /book.html, which every static host
  // serves correctly without extra configuration.
  trailingSlash: true,

  // The site uses plain <img> tags with lazy loading, so no image server.
  images: { unoptimized: true },
};

export default nextConfig;
