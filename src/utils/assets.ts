// Get a map of all asset files inside src/assets
const assetFiles = import.meta.glob<{ default: string }>("/src/assets/**/*", {
  eager: true,
});

/**
 * Resolves a string path (e.g., "@/assets/..." or "src/assets/...") to the compiled/hashed asset URL.
 * Falls back to the original path if the asset is not found.
 */
export const getAssetUrl = (path: string | undefined): string => {
  if (!path) return "";

  // Normalize path to match the glob keys starting with '/src/assets/'
  const normalizedPath = path
    .replace(/^@\//, "/src/")
    .replace(/^src\//, "/src/");

  return assetFiles[normalizedPath]?.default || path;
};
