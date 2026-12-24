/** URL slug for a tag, e.g. "AI investing" -> "ai-investing". Used for tag links and tag page lookup. */
export function tagToSlug(tag: string): string {
  return tag.trim().toLowerCase().replace(/\s+/g, "-");
}
