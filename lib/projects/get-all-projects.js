import { readProjectSlugs } from './read-project-slugs';
import { enrichWithPaths } from './enrich-with-paths';
import { enrichWithConfig } from './enrich-with-config';
import { enrichWithCoverImage } from './enrich-with-cover-image';
import { hasConfig } from './has-config';
import { byOrder } from './by-order';

export function getAllProjects() {
  return readProjectSlugs()
    .map(enrichWithPaths)
    .filter(hasConfig)
    .map(enrichWithConfig)
    .map(enrichWithCoverImage)
    .sort(byOrder);
}
