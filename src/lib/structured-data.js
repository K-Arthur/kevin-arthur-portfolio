/**
 * Structured data schemas for SEO (JSON-LD)
 * Used to help search engines understand portfolio content
 */

import { getSiteUrl, toAbsoluteUrl } from '@/lib/site-url';

const BASE_URL = getSiteUrl();

// Person schema for layout/about pages
export const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${BASE_URL}/#person`,
    "name": "Kevin Arthur",
    "givenName": "Kevin",
    "familyName": "Arthur",
    "jobTitle": "Software Developer & Product Engineer",
    "description": "Software developer and product engineer who moves between design and engineering depending on the project. Creator of Varve, Hutch, and Scent Cousin. Based in Vancouver, Canada.",
    "url": BASE_URL,
    "image": toAbsoluteUrl('/images/profile-image.jpg'),
    "sameAs": [
        "https://www.linkedin.com/in/kevinoarthur/",
        "https://www.behance.net/arthurkevin",
        "https://github.com/K-Arthur",
        "https://github.com/K-Arthur/hutch2",
        "https://varve.studio",
        "https://scentcousin.com"
    ],
    "worksFor": {
        "@type": "Organization",
        "name": "Varve",
        "url": "https://varve.studio"
    },
    "address": {
        "@type": "PostalAddress",
        "addressLocality": "Vancouver",
        "addressRegion": "BC",
        "addressCountry": "CA"
    },
    "alumniOf": [
        {
            "@type": "CollegeOrUniversity",
            "name": "Kwame Nkrumah University of Science And Technology"
        },
        {
            "@type": "CollegeOrUniversity",
            "name": "Fairleigh Dickinson University"
        }
    ],
    "knowsAbout": [
        "Software Development",
        "Product Engineering",
        "Full-Stack Development",
        "Design Engineering",
        "Product Design",
        "React",
        "TypeScript",
        "Next.js",
        "AI Interface Design",
        "Healthcare UX",
        "Design Systems",
        "Local-First Software",
        "Cross-Platform Applications",
        "Interaction Design"
    ]
};

/**
 * Generate CreativeWork schema for a case study
 * @param {Object} caseStudy - Case study data from MDX frontmatter
 * @returns {Object} JSON-LD CreativeWork schema
 */
export function getCaseStudySchema(caseStudy) {
    if (!caseStudy) return null;
    const imageUrl = toAbsoluteUrl(caseStudy.heroImage);

    const schema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": `${BASE_URL}/case-studies/${caseStudy.id || caseStudy.slug}`,
        "headline": caseStudy.title,
        "name": caseStudy.title,
        "description": caseStudy.metaDescription || caseStudy.summary,
        "author": {
            "@type": "Person",
            "@id": `${BASE_URL}/#person`,
            "name": "Kevin Arthur",
            "url": BASE_URL
        },
        "publisher": {
            "@type": "Person",
            "@id": `${BASE_URL}/#person`,
            "name": "Kevin Arthur",
            "url": BASE_URL
        },
        "datePublished": caseStudy.publishedAt,
        "dateModified": caseStudy.updatedAt || caseStudy.publishedAt,
        "image": imageUrl ? {
            "@type": "ImageObject",
            "url": imageUrl,
            "caption": caseStudy.heroImageAlt || caseStudy.title
        } : undefined,
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `${BASE_URL}/case-studies/${caseStudy.id || caseStudy.slug}`
        },
        "keywords": caseStudy.tags?.join(', ') || "Design Engineering, Product Design, Case Study",
        "articleSection": "Case Studies",
        "inLanguage": "en-US"
    };

    if (caseStudy.id === 'hutch') {
        schema.mentions = {
            "@type": "SoftwareApplication",
            "name": "Hutch",
            "applicationCategory": "DesktopApplication",
            "operatingSystem": "Windows, Linux",
            "url": "https://github.com/K-Arthur/hutch2",
            "description": "Desktop assistant that runs locally and asks before it changes files or sends anything. Still in development; nothing published yet."
        };
    }

    if (caseStudy.industry === 'creative-tools' && caseStudy.id === 'varve') {
        schema.mentions = {
            "@type": "SoftwareApplication",
            "name": "Varve",
            "applicationCategory": "DesignApplication",
            "operatingSystem": "Linux, macOS, Windows",
            "url": "https://varve.studio",
            "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD",
                "description": "Community Edition, free, no subscription, source-available (FSL-1.1-MIT)"
            }
        };
    }

    return schema;
}

/**
 * Portfolio/Website schema for home page
 */
export const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    "name": "Kevin Arthur Design",
    "description": "Software developer and product engineer in Vancouver, Canada. I move between design and engineering depending on the project.",
    "url": BASE_URL,
    "inLanguage": "en-US",
    "author": {
        "@type": "Person",
        "@id": `${BASE_URL}/#person`,
        "name": "Kevin Arthur"
    },
    "publisher": {
        "@type": "Person",
        "@id": `${BASE_URL}/#person`,
        "name": "Kevin Arthur"
    }
};

export const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${BASE_URL}/#profile`,
    "name": "Kevin Arthur | Software Developer & Product Engineer in Vancouver",
    "url": BASE_URL,
    "mainEntity": {
        "@id": `${BASE_URL}/#person`
    },
    "isPartOf": {
        "@id": `${BASE_URL}/#website`
    }
};

export function getCaseStudiesCollectionSchema(posts = []) {
    return {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": `${BASE_URL}/case-studies#collection`,
        "name": "Software Developer & Product Engineer Case Studies | Kevin Arthur",
        "url": `${BASE_URL}/case-studies`,
        "isPartOf": {
            "@id": `${BASE_URL}/#website`
        },
        "about": {
            "@id": `${BASE_URL}/#person`
        },
        "hasPart": posts.map((post) => ({
            "@type": "Article",
            "name": post.title,
            "url": `${BASE_URL}/case-studies/${post.id}`,
            "description": post.metaDescription || post.summary
        }))
    };
}

export const varveSoftwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": "https://varve.studio/#app",
    "name": "Varve",
    "applicationCategory": "DesignApplication",
    "operatingSystem": "Linux, macOS, Windows",
    "url": "https://varve.studio",
    "license": "https://github.com/varvedesign/varve/blob/master/LICENSE",
    "softwareVersion": "0.6.0",
    "description": "Free, local-first design suite. Source-available under FSL-1.1-MIT. React/TypeScript editor on a Rust/WASM engine.",
    "author": {
        "@id": `${BASE_URL}/#person`
    },
    "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "description": "Community Edition, free, no subscription, source-available (FSL-1.1-MIT)"
    }
};

// "Working with me" Q and A for the contact page: one source for the visible
// block and the FAQPage schema below. Facts only, all stated elsewhere on the site.
export const workingWithMeFaq = [
    {
        question: 'What roles are you looking for?',
        answer: 'Software developer roles, including full-stack and frontend work, and roles where I design the interface and write the production code.',
    },
    {
        question: 'Where are you based?',
        answer: 'I am based in Vancouver, BC, Canada.',
    },
    {
        question: 'What do you build?',
        answer: 'I move between design and engineering depending on the project. Some work is research, Figma, and the interface. Some of it is React, TypeScript, Next.js, or Rust. Recent work includes Varve, a free local-first design suite, source-available (FSL-1.1-MIT), public beta v0.6.0; Hutch, a desktop assistant still in development that runs locally and asks before it changes files; Scent Cousin, a fragrance companion live in active buildout with a 139,638-record catalogue; and OpenCode Harness, a VS Code client with 13,000+ downloads.',
    },
    {
        question: 'How do we start?',
        answer: 'Email hello@kevinarthur.design or send the form on this page, and I will take it from there.',
    },
];

export const workingWithMeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${BASE_URL}/contact#faq`,
    "mainEntity": workingWithMeFaq.map((item) => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer,
        },
    })),
};
