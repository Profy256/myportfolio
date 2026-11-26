/**
 * Prefix for assets in `public/` and for the exported site when it is served
 * from a sub-path (GitHub Pages project sites). Empty for a root deployment,
 * `/myportfolio` when the Pages workflow builds the project-site copy.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
