// The same source is published twice: at the domain root and at
// `/<repo>` for the GitHub Pages project site. The workflow sets this for the
// project-site build; a root build leaves it empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true },
  output: "export",
  trailingSlash: true,
  basePath,
};

export default nextConfig;
