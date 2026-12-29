import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { cache } from 'react';

const postsDirectory = path.join(process.cwd(), 'content', 'case-studies');

// Strategic ordering: Flagship work first, then supporting, then concepts
const STRATEGIC_ORDER = [
  'varve',                                   // Featured: software flagship, public beta v0.6.0, source-available (FSL-1.1-MIT)
  'hutch',                                   // Own product: desktop assistant in development, local-first, asks first
  'scent-cousin',                            // Own product: live in active buildout at scentcousin.com
  'moremi-ai-multimodal-medical-platform',  // Product design for clinical-AI tools
  'opencode-harness',                        // Engineering flagship: deterministic AI dev tool
  'moremi-collaborate',                      // Strong follow-up: shipped feature
  'minohealth-ai-blog',                      // Supporting: content design
  'snackbox-404',                            // Micro-project: shipped
  'kamen-rider-game-hud',                    // Concept: personal work
];

export function isDraftOrNoindex(post) {
  return Boolean(post?.draft || post?.noindex);
}

export function isListedCaseStudy(post) {
  return !post?.draft;
}

/** Only metrics Kevin has confirmed. Unconfirmed stay in MDX frontmatter for the docs list. */
export function publicResults(results) {
  if (!Array.isArray(results)) return [];
  return results.filter((item) => item && item.confirmed !== false);
}

function toPublicPost(post) {
  if (!post) return post;
  return {
    ...post,
    results: publicResults(post.results),
  };
}

export const getSortedCaseStudiesData = cache(() => {
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames.map((fileName) => {
    const id = fileName.replace(/\.mdx$/, '');
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);

    return toPublicPost({
      id,
      ...matterResult.data,
    });
  });

  // Sort by strategic priority first, then by date for items not in the order list
  allPostsData.sort((a, b) => {
    const indexA = STRATEGIC_ORDER.indexOf(a.id);
    const indexB = STRATEGIC_ORDER.indexOf(b.id);

    // If both are in strategic order, sort by that
    if (indexA !== -1 && indexB !== -1) {
      return indexA - indexB;
    }

    // If only a is in strategic order, it comes first
    if (indexA !== -1) return -1;

    // If only b is in strategic order, it comes first
    if (indexB !== -1) return 1;

    // Fallback to date sort for any unlisted items
    if (a.publishedAt < b.publishedAt) {
      return 1;
    } else {
      return -1;
    }
  });

  return allPostsData;
});

/** Public listings and sitemap — drafts stay on disk and generate a noindex page. */
export function getListedCaseStudiesData() {
  return getSortedCaseStudiesData().filter(isListedCaseStudy);
}

// Alias function for the case studies page
export function getCaseStudies() {
  return getListedCaseStudiesData();
}

export function getAllCaseStudyIds() {
  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames.map((fileName) => ({
    id: fileName.replace(/\.mdx$/, ''),
  }));
}

export async function getCaseStudyData(id) {
  if (!id || id === 'undefined') return null;
  try {
    const fullPath = path.join(postsDirectory, `${id}.mdx`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return toPublicPost({
      id,
      content,
      ...data,
    });
  } catch (error) {
    console.error(`Error loading case study ${id}:`, error);
    return null;
  }
}
