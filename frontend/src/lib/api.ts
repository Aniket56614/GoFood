const rawApiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim() ?? "";

const normalizedApiBaseUrl = rawApiBaseUrl.replace(/\/+$/, "");

export const getApiUrl = (path: string) => {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  if (normalizedApiBaseUrl) {
    return `${normalizedApiBaseUrl}${normalizedPath}`;
  }

  return normalizedPath;
};
