import { NewsArticle, NewsCategory } from '../data/naskenData';

export function filterNewsArticles(
  articles: NewsArticle[],
  searchQuery: string,
  category: 'All categories' | NewsCategory
): NewsArticle[] {
  const q = searchQuery.trim().toLowerCase();
  return articles.filter((article) => {
    if (category !== 'All categories' && article.category !== category) {
      return false;
    }
    if (q.length > 0) {
      const hay = `${article.title} ${article.excerpt} ${article.date} ${article.category} ${article.locationLabel ?? ''}`.toLowerCase();
      if (!hay.includes(q)) {
        return false;
      }
    }
    return true;
  });
}

export function formatArticleCountLabel(filteredCount: number, totalCount: number): string {
  if (filteredCount === 0) {
    return `0 of ${totalCount} articles`;
  }
  return `1–${filteredCount} of ${totalCount} articles`;
}
