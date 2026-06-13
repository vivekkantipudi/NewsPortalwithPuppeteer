/**
 * Article Detail Page
 * Route: #/article/:id
 */
import { getArticleById } from '../data/articles.js';

export function renderArticleDetailPage(id) {
  const article = getArticleById(id);

  if (!article) {
    return `
      <main class="main-content" role="main">
        <div class="article-detail fade-in-up">
          <a href="#/articles" class="back-link" aria-label="Return to articles list">
            <span aria-hidden="true">←</span> Back to Articles
          </a>
          <div class="no-results">
            <div class="no-results-icon" aria-hidden="true">📄</div>
            <h1>Article Not Found</h1>
            <p>The article you are looking for does not exist or has been removed.</p>
          </div>
        </div>
      </main>
    `;
  }

  const contentHtml = article.content.map(p => `<p>${p}</p>`).join('');

  return `
    <main class="main-content" role="main">
      <article class="article-detail fade-in-up">
        <a href="#/articles" class="back-link" data-testid="back-to-articles" aria-label="Return to articles list">
          <span aria-hidden="true">←</span> Back to Articles
        </a>

        <header class="article-detail-header">
          <span class="article-detail-category" aria-label="Category: ${article.category}">${article.category}</span>
          <h1 class="article-detail-title" data-testid="article-title">${article.title}</h1>
          <div class="article-detail-meta">
            <div class="meta-item">
              <span class="meta-label">Author</span>
              <span class="meta-value" data-testid="article-author">${article.author}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Published</span>
              <time class="meta-value" data-testid="article-date" datetime="${article.date}">${article.date}</time>
            </div>
            <div class="meta-item">
              <span class="meta-label">Read Time</span>
              <span class="meta-value">${article.readTime}</span>
            </div>
          </div>
        </header>

        <figure class="article-detail-image" data-testid="article-featured-image">
          <img
            src="${article.imageUrl}"
            alt="Featured image for article: ${article.title}"
            width="800"
            height="450"
          />
        </figure>

        <div class="article-detail-content" data-testid="article-content">
          ${contentHtml}
        </div>
      </article>
    </main>
  `;
}
