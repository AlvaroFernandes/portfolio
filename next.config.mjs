/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `next build` writes plain files to ./out, which
  // .github/workflows/ci.yml uploads to Hostinger.
  output: "export",
  // Image optimization needs a Node server, so images are served as-is.
  images: { unoptimized: true },
};

export default nextConfig;
