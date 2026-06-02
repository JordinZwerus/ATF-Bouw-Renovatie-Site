import fs from 'fs';
import path from 'path';
import { PROJECTS_DIRECTORY, IMAGE_EXTENSION_PATTERN } from './project-constants';

export function getProjectImages(slug, type) {
  if (path.basename(slug) !== slug || path.basename(type) !== type) return [];
  const directory = path.join(PROJECTS_DIRECTORY, slug, type);
  if (!fs.existsSync(directory)) return [];
  return fs
    .readdirSync(directory)
    .filter((filename) => IMAGE_EXTENSION_PATTERN.test(filename))
    .sort()
    .map((filename) => `/projects/${slug}/${type}/${filename}`);
}
