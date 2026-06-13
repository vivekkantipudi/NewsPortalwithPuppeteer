/**
 * Site Footer component
 */
export function renderFooter() {
  return `
    <footer class="site-footer" role="contentinfo">
      <div class="footer-inner">
        <p class="footer-text">&copy; 2026 NewsVault. All rights reserved.</p>
        <nav class="footer-links" aria-label="Footer navigation">
          <a href="#/articles" class="footer-link">Articles</a>
          <span class="footer-link">Privacy Policy</span>
          <span class="footer-link">Terms of Service</span>
        </nav>
      </div>
    </footer>
  `;
}
