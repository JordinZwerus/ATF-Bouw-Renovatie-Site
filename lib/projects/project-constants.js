import path from 'path';

export const PROJECTS_DIRECTORY = path.join(process.cwd(), 'public', 'projects');
export const IMAGE_EXTENSION_PATTERN = /\.(jpg|jpeg|png|webp|avif)$/i;
export const UNSUPPORTED_IMAGE_EXTENSION_PATTERN = /\.(heic|heif)$/i;
export const COVER_IMAGE_CANDIDATES = ['.jpg', '.jpeg', '.png', '.webp', '.avif'].map(
  (extension) => `after-1${extension}`,
);
