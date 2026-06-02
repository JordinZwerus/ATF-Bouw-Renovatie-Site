import fs from 'fs';
import path from 'path';
import { COVER_IMAGE_CANDIDATES } from './project-constants';

export function enrichWithCoverImage(project) {
  const afterDirectory = path.join(project.directory, 'after');
  const coverFile = COVER_IMAGE_CANDIDATES.find((filename) =>
    fs.existsSync(path.join(afterDirectory, filename)),
  );
  return {
    ...project,
    coverImage: coverFile ? `/projects/${project.slug}/after/${coverFile}` : null,
  };
}
