/**
 * Site Header component
 */
export function renderHeader() {
  return `
    <header class="site-header" role="banner">
      <div class="header-inner">
        <a href="#/articles" class="logo" aria-label="NewsVault homepage">
          <span class="logo-icon" aria-hidden="true">N</span>
          <span class="logo-text">NewsVault</span>
        </a>
        <nav class="nav-links" aria-label="Main navigation">
          <a href="#/articles" class="nav-link active" aria-label="Browse all articles">Articles</a>
        </nav>
      </div>
    </header>
  `;
}
