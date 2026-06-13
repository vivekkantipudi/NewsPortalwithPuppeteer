/**
 * Articles Listing Page
 * Route: #/articles
 */
import { articles } from '../data/articles.js';
import { renderArticleCard } from '../components/article-card.js';
import { navigateTo } from '../router.js';

export function renderArticlesPage() {
  const searchIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>`;

  const html = `
    <main class="main-content" role="main">
      <section class="page-hero">
        <h1>Latest Stories</h1>
        <p>Discover the most compelling stories from around the world. In-depth reporting on technology, science, culture, and more.</p>
      </section>

      <div class="search-bar" role="search">
        <label for="search-input-field">Search articles</label>
        <span class="search-icon">${searchIcon}</span>
        <input
          type="text"
          id="search-input-field"
          data-testid="search-input"
          placeholder="Search articles by title, topic, or author..."
          aria-label="Search articles"
        />
        <button class="search-btn" data-testid="search-button" aria-label="Submit search">
          Search
        </button>
      </div>

      <div class="articles-grid" data-testid="articles-list" role="list" aria-label="Articles list">
        ${articles.map(article => renderArticleCard(article)).join('')}
      </div>
    </main>
  `;

  return html;
}

export function initArticlesPage() {
  const searchInput = document.querySelector('[data-testid="search-input"]');
  const searchButton = document.querySelector('[data-testid="search-button"]');

  if (searchButton && searchInput) {
    const handleSearch = () => {
      const query = searchInput.value.trim();
      if (query) {
        navigateTo(`#/search?q=${encodeURIComponent(query)}`);
      }
    };

    searchButton.addEventListener('click', handleSearch);
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        handleSearch();
      }
    });
  }
}
