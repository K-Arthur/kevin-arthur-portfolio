/** Card copy stays separate from the case-study page title and summary. */

export function cardTitle(post) {
  return post?.cardTitle || post?.title || '';
}

export function cardSummary(post) {
  return post?.cardSummary || post?.summary || '';
}

export function cardMeta(post) {
  return post?.cardMeta || post?.duration || '';
}

export function cardHighlight(post) {
  if (post?.cardHighlight?.value) return post.cardHighlight;
  return null;
}
