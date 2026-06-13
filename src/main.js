/**
 * NewsVault — Main Application Entry
 * Initializes the router and renders pages
 */
import { addRoute, initRouter, setNotFoundHandler } from './router.js';
import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { renderArticlesPage, initArticlesPage } from './pages/articles.js';
import { renderArticleDetailPage } from './pages/article-detail.js';
import { renderSearchPage, initSearchPage } from './pages/search.js';

const app = document.getElementById('app');

function render(pageHtml) {
  app.innerHTML = renderHeader() + pageHtml + renderFooter();
  // Scroll to top on page change
  window.scrollTo(0, 0);
}

// Register routes
addRoute('/articles', () => {
  render(renderArticlesPage());
  initArticlesPage();
});

addRoute('/article/:id', ({ id }) => {
  render(renderArticleDetailPage(id));
});

addRoute('/search', ({ q }) => {
  const query = q || '';
  render(renderSearchPage(query));
  initSearchPage();
});

setNotFoundHandler(() => {
  render(`
    <main class="main-content" role="main">
      <div class="no-results fade-in-up">
        <div class="no-results-icon" aria-hidden="true">🔮</div>
        <h1>Page Not Found</h1>
        <p>The page you are looking for doesn't exist. <a href="#/articles">Return to articles</a>.</p>
      </div>
    </main>
  `);
});

// Initialize the application
initRouter();
