import fs from 'fs';
import path from 'path';
import {
  PROJECTS_DIRECTORY,
  IMAGE_EXTENSION_PATTERN,
  UNSUPPORTED_IMAGE_EXTENSION_PATTERN,
} from './project-constants';

export function getProjectImages(slug, type) {
  if (path.basename(slug) !== slug || path.basename(type) !== type) return [];
  const directory = path.join(PROJECTS_DIRECTORY, slug, type);
  if (!fs.existsSync(directory)) return [];
  const filenames = fs.readdirSync(directory);

  const unsupported = filenames.filter((filename) => UNSUPPORTED_IMAGE_EXTENSION_PATTERN.test(filename));
  if (unsupported.length > 0) {
    console.warn(
      `[getProjectImages] Overgeslagen (niet-ondersteund formaat, converteer naar jpeg/png/webp): ${unsupported
        .map((filename) => `${slug}/${type}/${filename}`)
        .join(', ')}`,
    );
  }

  return filenames
    .filter((filename) => IMAGE_EXTENSION_PATTERN.test(filename))
    .sort()
    .map((filename) => `/projects/${slug}/${type}/${filename}`);
}
