// Gets every article, in the order set by each file's "order" number.
import { getCollection } from 'astro:content';

export async function getArticles() {
  const articles = await getCollection('articles');
  return articles.sort(
    (a, b) => (a.data.order ?? Infinity) - (b.data.order ?? Infinity),
  );
}
