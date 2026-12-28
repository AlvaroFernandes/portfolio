/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `next build` writes plain files to ./out, which
  // .github/workflows/ci.yml uploads to Hostinger.
  output: "export",
  // Export pages as folder/index.html so Apache (Hostinger) serves /projects/x/ directly.
  trailingSlash: true,
  // Image optimization needs a Node server, so images are served as-is.
  images: { unoptimized: true },
};

export default nextConfig;
