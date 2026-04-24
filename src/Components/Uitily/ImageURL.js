const baseURL = "http://127.0.0.1:8000";

const normalizePath = (path = "") => {
  if (typeof path !== "string") return "";
  return path.trim().replace(/\\/g, "/");
};

const buildFromBase = (path = "") => {
  const cleanPath = normalizePath(path).replace(/^\/+/, "");
  if (!cleanPath) return "";
  return `${baseURL}/${cleanPath}`;
};

export const getImageUrlCandidates = (imagePath) => {
  if (!imagePath || typeof imagePath !== "string") return [];

  const normalized = normalizePath(imagePath);
  if (!normalized) return [];

  const candidates = [];
  const addCandidate = (value) => {
    if (!value) return;
    if (!candidates.includes(value)) candidates.push(value);
  };

  // Keep old absolute links and local host variants for migrated DB rows.
  if (/^https?:\/\//i.test(normalized)) {
    addCandidate(normalized);
    addCandidate(normalized.replace("127.0.0.1", "localhost"));
    addCandidate(normalized.replace("localhost", "127.0.0.1"));
  }

  // Legacy rows sometimes keep full local file path that includes uploads/.
  const uploadsIndex = normalized.toLowerCase().indexOf("uploads/");
  if (uploadsIndex !== -1) {
    addCandidate(buildFromBase(normalized.slice(uploadsIndex)));
  }

  const cleanPath = normalized.replace(/^\/+/, "");
  addCandidate(buildFromBase(cleanPath));
  addCandidate(buildFromBase(`uploads/${cleanPath}`));
  addCandidate(buildFromBase(`images/${cleanPath}`));
  addCandidate(buildFromBase(`img/${cleanPath}`));

  // Old DB rows may store only filename, e.g. products-xxx-cover.jpeg
  // Try common upload folders based on filename prefix.
  const lowerPath = cleanPath.toLowerCase();
  if (!cleanPath.includes("/")) {
    if (lowerPath.startsWith("products-")) {
      addCandidate(buildFromBase(`uploads/products/${cleanPath}`));
      addCandidate(buildFromBase(`products/${cleanPath}`));
    }
    if (lowerPath.startsWith("category-") || lowerPath.startsWith("categories-")) {
      addCandidate(buildFromBase(`uploads/categories/${cleanPath}`));
      addCandidate(buildFromBase(`categories/${cleanPath}`));
    }
    if (lowerPath.startsWith("brand-") || lowerPath.startsWith("brands-")) {
      addCandidate(buildFromBase(`uploads/brands/${cleanPath}`));
      addCandidate(buildFromBase(`brands/${cleanPath}`));
    }
  }

  return candidates;
};

export const getImageUrl = (imagePath) => getImageUrlCandidates(imagePath)[0] || "";

