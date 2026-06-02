import { getAllProjects } from './get-all-projects';

export function getAdjacentProjects(slug) {
  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((project) => project.slug === slug);
  return {
    previous: currentIndex > 0 ? allProjects[currentIndex - 1] : null,
    next: currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null,
  };
}
