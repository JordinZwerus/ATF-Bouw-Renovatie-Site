import { getAllProjects } from '@/lib/projects/get-all-projects';

export const dynamic = 'force-static';

const baseUrl = 'https://atfbouwenrenovatie.nl';

export default function sitemap() {
  const now = new Date();
  const staticRoutes = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${baseUrl}/projecten`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${baseUrl}/privacyverklaring`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const projectRoutes = getAllProjects().map((project) => ({
    url: `${baseUrl}/projecten/${project.slug}`,
    lastModified: now,
    changeFrequency: 'yearly',
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes];
}
