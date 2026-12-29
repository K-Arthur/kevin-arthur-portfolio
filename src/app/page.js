import { getListedCaseStudiesData } from '@/lib/case-studies';
import { profilePageSchema, varveSoftwareSchema } from '@/lib/structured-data';
import HomeClient from './HomeClient';

export const dynamic = 'force-static';

export const metadata = {
  title: { absolute: 'Kevin Arthur | Software Developer & Product Engineer' },
  description: 'Software developer and product engineer in Vancouver, Canada. I design, build and ship React and TypeScript products: Varve, Hutch, Scent Cousin and OpenCode Harness (13,000+ downloads).',
  openGraph: {
    title: 'Kevin Arthur | Software Developer & Product Engineer',
    description: 'Software developer and product engineer in Vancouver, Canada. I design, build and ship React and TypeScript products: Varve, Hutch, Scent Cousin and OpenCode Harness (13,000+ downloads).',
    url: '/',
    type: 'website',
    siteName: 'Kevin Arthur Design',
    locale: 'en_US',
    images: [
      {
        url: '/images/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Kevin Arthur — Software Developer & Product Engineer · Vancouver, Canada',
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
