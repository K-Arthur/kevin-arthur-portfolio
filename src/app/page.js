import { getListedCaseStudiesData } from '@/lib/case-studies';
import { profilePageSchema, varveSoftwareSchema } from '@/lib/structured-data';
import HomeClient from './HomeClient';

export const dynamic = 'force-static';

export const metadata = {
  title: { absolute: 'Kevin Arthur | Software Developer in Vancouver' },
  description: 'Kevin Arthur is a software developer in Vancouver, Canada. He designs product interfaces and ships them in React and TypeScript, including Varve, Hutch, and Scent Cousin.',
  openGraph: {
    title: 'Kevin Arthur | Software Developer in Vancouver',
    description: 'Kevin Arthur is a software developer in Vancouver, Canada. He designs product interfaces and ships them in React and TypeScript, including Varve, Hutch, and Scent Cousin.',
    url: '/',
    type: 'website',
    siteName: 'Kevin Arthur Design',
    locale: 'en_US',
    images: [
      {
        url: '/images/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Kevin Arthur, software developer in Vancouver, Canada',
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
