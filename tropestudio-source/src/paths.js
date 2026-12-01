// Data URLs in the recovered archive start at /; resolve them within this app.
export const assetUrl = path => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
