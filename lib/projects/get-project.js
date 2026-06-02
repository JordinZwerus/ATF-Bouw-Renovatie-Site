import { enrichWithPaths } from './enrich-with-paths';
import { enrichWithConfig } from './enrich-with-config';
import { enrichWithCoverImage } from './enrich-with-cover-image';
import { hasConfig } from './has-config';

export function getProject(slug) {
  const withPaths = enrichWithPaths(slug);
  if (!hasConfig(withPaths)) return null;
  return enrichWithCoverImage(enrichWithConfig(withPaths));
}
