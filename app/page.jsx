import { Hero } from '@/components/sections/home/hero';
import { AboutSection } from '@/components/sections/home/about-section';
import { ServicesSection } from '@/components/sections/home/services-section';
import { ProjectsPreview } from '@/components/sections/home/projects-preview';
import { CTASection } from '@/components/sections/home/cta-section';
import { company } from '@/lib/content';
import { getRandomProjects } from '@/lib/projects/get-random-projects';

export const metadata = {
  title: { absolute: 'ATF Bouw & Renovatie | Badkamer- en toiletrenovaties Zuid-Holland' },
  description:
    'Strak vakwerk in badkamer- en toiletrenovaties, binnenrenovaties en herstelwerk. Gevestigd in Hendrik-Ido-Ambacht, werkzaam in Zuid-Holland en omgeving.',
  alternates: { canonical: '/' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: company.name,
  slogan: company.slogan,
  email: company.email,
  description:
    'ATF Bouw & Renovatie is gespecialiseerd in badkamer- en toiletrenovaties, binnenrenovaties en herstelwerk.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: company.location,
    addressRegion: 'Zuid-Holland',
    addressCountry: 'NL',
  },
  areaServed: { '@type': 'Place', name: company.region },
  identifier: [
    { '@type': 'PropertyValue', propertyID: 'KvK', value: company.kvk },
    { '@type': 'PropertyValue', propertyID: 'BTW', value: company.btw },
  ],
};

export default function HomePage() {
  const projects = getRandomProjects(4);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <AboutSection />
      <ServicesSection />
      <ProjectsPreview projects={projects} />
      <CTASection />
    </>
  );
}
