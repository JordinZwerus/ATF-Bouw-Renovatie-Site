import fs from 'fs';
import path from 'path';
import { PROJECTS_DIRECTORY } from './project-constants';

export function readProjectSlugs() {
  if (!fs.existsSync(PROJECTS_DIRECTORY)) return [];
  return fs
    .readdirSync(PROJECTS_DIRECTORY)
    .filter((name) => fs.statSync(path.join(PROJECTS_DIRECTORY, name)).isDirectory());
}
