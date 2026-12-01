import { getListedCaseStudiesData } from '@/lib/case-studies';
import { profilePageSchema, varveSoftwareSchema } from '@/lib/structured-data';
import HomeClient from './HomeClient';

export const dynamic = 'force-static';

export const metadata = {
  title: 'Kevin Arthur | Design Engineer & Product Designer',
  description: 'Product designer and frontend engineer in Vancouver. I design and build web products end to end: Varve, and OpenCode Harness (13,000+ downloads). Project work now, full-time from January 2027.',
  openGraph: {
    title: 'Kevin Arthur | Design Engineer & Product Designer',
    description: 'Product designer and frontend engineer in Vancouver. I design and build web products end to end: Varve, and OpenCode Harness (13,000+ downloads). Project work now, full-time from January 2027.',
    url: '/',
    type: 'website',
    siteName: 'Kevin Arthur Design',
    locale: 'en_US',
    images: [
      {
        url: '/images/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Kevin Arthur — Design Engineer · Vancouver, Canada',
      },
    ],
  },
};

export default function HomePage() {
    const allPostsData = getListedCaseStudiesData();

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(varveSoftwareSchema) }}
        />
        <HomeClient posts={allPostsData} />
      </>
    );
}
