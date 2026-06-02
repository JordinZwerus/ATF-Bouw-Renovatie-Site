import fs from 'fs';

export function enrichWithConfig(project) {
  const config = JSON.parse(fs.readFileSync(project.configPath, 'utf-8'));
  return { ...project, ...config };
}
