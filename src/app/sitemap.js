import { getListedCaseStudiesData, isDraftOrNoindex } from '@/lib/case-studies';
import { getSiteUrl } from '@/lib/site-url';

// Force static generation for export
export const dynamic = 'force-static';

export default async function sitemap() {
  const baseUrl = getSiteUrl();

  // Static pages
  const routes = [
    '',
    '/about',
    '/contact',
    '/case-studies',
    '/lab',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: route === '' ? 1 : route === '/lab' ? 0.5 : 0.8,
  }));

  // Dynamic pages (Case Studies from Markdown)
  let caseStudies = [];
  try {
    const allPostsData = getListedCaseStudiesData().filter((post) => !isDraftOrNoindex(post));
    caseStudies = allPostsData.map((post) => ({
      url: `${baseUrl}/case-studies/${post.id}`,
      lastModified: new Date(post.updatedAt || post.publishedAt),
      changeFrequency: 'monthly',
      priority: 0.7,
    }));
  } catch (error) {
    console.error("Error generating sitemap for case studies:", error);
  }

  return [...routes, ...caseStudies];
}
