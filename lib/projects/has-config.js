import fs from 'fs';

export function hasConfig(project) {
  return fs.existsSync(project.configPath);
}
