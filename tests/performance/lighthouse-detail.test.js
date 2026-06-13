/**
 * Lighthouse Performance Test — Article Detail Page
 * Runs Lighthouse audit on the /article/1 route and generates a JSON report.
 *
 * Output: performance-reports/article-detail-lighthouse.json
 */
import puppeteer from 'puppeteer';
import lighthouse from 'lighthouse';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const APP_URL = 'http://localhost:3000/#/article/1';
const REPORT_DIR = path.join(__dirname, '..', '..', 'performance-reports');
const REPORT_FILE = path.join(REPORT_DIR, 'article-detail-lighthouse.json');
const MAX_RETRIES = 3;

// Performance budget thresholds
const BUDGET = {
  performanceScore: 85,
  accessibilityScore: 90,
};

async function runAudit(attempt = 1) {
  let browser;
  try {
    console.log(`🚀 Starting Lighthouse audit for Article Detail page (attempt ${attempt}/${MAX_RETRIES})...`);
    console.log(`   URL: ${APP_URL}`);
    console.log('');

    // Launch browser
    browser = await puppeteer.launch({
      headless: 'new',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
      ],
    });

    // Get the browser's WebSocket endpoint port
    const browserWSEndpoint = browser.wsEndpoint();
    const port = new URL(browserWSEndpoint).port;

    console.log(`   Browser launched on port: ${port}`);

    // Run Lighthouse audit
    const result = await lighthouse(APP_URL, {
      port: port,
      output: 'json',
      logLevel: 'error',
      onlyCategories: ['performance', 'accessibility'],
    });

    const lhr = result.lhr;

    // Ensure the reports directory exists
    if (!fs.existsSync(REPORT_DIR)) {
      fs.mkdirSync(REPORT_DIR, { recursive: true });
    }

    // Save the full report
    fs.writeFileSync(REPORT_FILE, JSON.stringify(lhr, null, 2));
    console.log(`   📄 Report saved to: ${REPORT_FILE}`);
    console.log('');

    // Extract scores
    const performanceScore = (lhr.categories.performance.score * 100).toFixed(0);
    const accessibilityScore = (lhr.categories.accessibility.score * 100).toFixed(0);

    // Extract Core Web Vitals
    const fcp = lhr.audits['first-contentful-paint'].numericValue;
    const lcp = lhr.audits['largest-contentful-paint'].numericValue;
    const cls = lhr.audits['cumulative-layout-shift'].numericValue;
    const tbt = lhr.audits['total-blocking-time'].numericValue;

    // Print results
    console.log('   ┌─────────────────────────────────────────────────┐');
    console.log('   │     ARTICLE DETAIL PAGE — LIGHTHOUSE RESULTS    │');
    console.log('   ├─────────────────────────────────────────────────┤');
    console.log(`   │  Performance Score:   ${performanceScore.padStart(4)} / 100  ${performanceScore >= BUDGET.performanceScore ? '✅' : '❌'}  (min: ${BUDGET.performanceScore})     │`);
    console.log(`   │  Accessibility Score: ${accessibilityScore.padStart(4)} / 100  ${accessibilityScore >= BUDGET.accessibilityScore ? '✅' : '❌'}  (min: ${BUDGET.accessibilityScore})     │`);
    console.log('   ├─────────────────────────────────────────────────┤');
    console.log(`   │  FCP:  ${fcp.toFixed(0).padStart(6)} ms                               │`);
    console.log(`   │  LCP:  ${lcp.toFixed(0).padStart(6)} ms                               │`);
    console.log(`   │  CLS:  ${cls.toFixed(4).padStart(8)}                               │`);
    console.log(`   │  TBT:  ${tbt.toFixed(0).padStart(6)} ms                               │`);
    console.log('   └─────────────────────────────────────────────────┘');
    console.log('');

    // Check budget compliance
    const failures = [];
    if (performanceScore < BUDGET.performanceScore) failures.push(`Performance score ${performanceScore} < ${BUDGET.performanceScore}`);
    if (accessibilityScore < BUDGET.accessibilityScore) failures.push(`Accessibility score ${accessibilityScore} < ${BUDGET.accessibilityScore}`);

    if (failures.length > 0) {
      console.log('   ⚠️  Budget violations:');
      failures.forEach(f => console.log(`      - ${f}`));
      console.log('');
    } else {
      console.log('   ✅ All performance budgets met!');
      console.log('');
    }

  } catch (error) {
    console.error(`❌ Error on attempt ${attempt}: ${error.message}`);
    if (browser) {
      try { await browser.close(); } catch (_) {}
      browser = null;
    }
    if (attempt < MAX_RETRIES) {
      console.log(`   Retrying in 2 seconds...`);
      await new Promise(r => setTimeout(r, 2000));
      return runAudit(attempt + 1);
    }
    console.error('❌ All retry attempts failed.');
    process.exit(1);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

runAudit();
