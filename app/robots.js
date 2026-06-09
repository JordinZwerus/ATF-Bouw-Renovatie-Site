export const dynamic = 'force-static';

const baseUrl = 'https://atfbouwenrenovatie.nl';

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
