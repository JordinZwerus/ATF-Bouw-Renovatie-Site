import { getAllProjects } from './get-all-projects';
import { shuffled } from './shuffled';

export function getRandomProjects(count) {
  return shuffled(getAllProjects()).slice(0, count);
}
