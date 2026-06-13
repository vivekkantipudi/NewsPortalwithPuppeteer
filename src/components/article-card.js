/**
 * Reusable Article Card component
 */
export function renderArticleCard(article) {
  return `
    <article class="article-card" data-testid="article-card-${article.id}">
      <div class="article-card-image">
        <img
          src="${article.imageUrl}"
          alt="Featured image for article: ${article.title}"
          loading="lazy"
          width="800"
          height="450"
        />
        <span class="article-card-category" aria-label="Category: ${article.category}">${article.category}</span>
      </div>
      <div class="article-card-body">
        <div class="article-card-meta">
          <span>${article.author}</span>
          <span class="dot" aria-hidden="true"></span>
          <time datetime="${article.date}">${article.date}</time>
          <span class="dot" aria-hidden="true"></span>
          <span>${article.readTime}</span>
        </div>
        <h2 class="article-card-title" data-testid="article-title-${article.id}">${article.title}</h2>
        <p class="article-card-excerpt" data-testid="article-excerpt-${article.id}">${article.excerpt}</p>
        <a href="#/article/${article.id}" class="article-card-link" data-testid="article-link-${article.id}" aria-label="Read full article: ${article.title}">
          Read Article <span class="arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  `;
}
