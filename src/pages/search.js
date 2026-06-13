/**
 * Search Results Page
 * Route: #/search?q=query
 */
import { searchArticles } from '../data/articles.js';
import { renderArticleCard } from '../components/article-card.js';
import { navigateTo } from '../router.js';

export function renderSearchPage(query) {
  const results = searchArticles(query);
  const resultsHtml = results.length > 0
    ? `<div class="articles-grid" data-testid="search-results-list" role="list" aria-label="Search results">
        ${results.map(article => renderArticleCard(article)).join('')}
      </div>`
    : `<div data-testid="search-results-list" role="list" aria-label="Search results">
        <div class="no-results">
          <div class="no-results-icon" aria-hidden="true">🔍</div>
          <h2>No Results Found</h2>
          <p>We couldn't find any articles matching "<strong>${escapeHtml(query)}</strong>". Try a different search term.</p>
        </div>
      </div>`;

  const searchIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>`;

  return `
    <main class="main-content" role="main">
      <div class="fade-in-up">
        <a href="#/articles" class="back-link" aria-label="Return to articles list">
          <span aria-hidden="true">←</span> Back to Articles
        </a>

        <div class="search-bar" role="search" style="margin-bottom: var(--space-8);">
          <label for="search-results-input-field">Search articles</label>
          <span class="search-icon">${searchIcon}</span>
          <input
            type="text"
            id="search-results-input-field"
            data-testid="search-input"
            placeholder="Search articles..."
            value="${escapeHtml(query)}"
            aria-label="Search articles"
          />
          <button class="search-btn" data-testid="search-button" aria-label="Submit search">
            Search
          </button>
        </div>

        <div class="search-results-header">
          <h1>Search Results</h1>
          <p class="search-query-display" data-testid="search-query-display">
            Showing results for: <strong>"${escapeHtml(query)}"</strong>
          </p>
          <p class="results-count" data-testid="results-count">
            ${results.length} ${results.length === 1 ? 'result' : 'results'} found
          </p>
        </div>

        ${resultsHtml}
      </div>
    </main>
  `;
}

export function initSearchPage() {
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

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
