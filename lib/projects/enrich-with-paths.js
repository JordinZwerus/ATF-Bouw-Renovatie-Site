import path from 'path';
import { PROJECTS_DIRECTORY } from './project-constants';

export function enrichWithPaths(slug) {
  const directory = path.join(PROJECTS_DIRECTORY, slug);
  return {
    slug,
    directory,
    configPath: path.join(directory, 'config.json'),
  };
}
