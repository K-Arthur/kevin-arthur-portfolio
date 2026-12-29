const INDUSTRY_LABELS = {
  'creative-tools': 'Creative tools',
  'desktop assistant': 'Desktop assistant',
  fragrance: 'Fragrance',
  healthtech: 'Healthtech',
  'Healthtech / Research': 'Healthtech research',
  'developer-tools': 'Developer tools',
  'e-commerce': 'E-commerce',
  gaming: 'Gaming',
};

export function industryLabel(industry) {
  if (!industry) return '';
  return INDUSTRY_LABELS[industry] || industry.replace(/-/g, ' ');
}
