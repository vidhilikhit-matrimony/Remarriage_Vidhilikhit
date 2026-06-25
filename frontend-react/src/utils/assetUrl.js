const S3_STATIC = import.meta.env.VITE_STATIC_S3_URL || '';

export const getAssetUrl = (path) => {
    // If path doesn't start with a slash, add it
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return `${S3_STATIC}${normalizedPath}`;
};
