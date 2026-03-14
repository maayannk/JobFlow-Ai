const { chromium } = require("playwright");

async function scrapeJobs(keywords = "nodejs") {
  console.log(`Starting scraper for keywords: ${keywords}`);
  const browser = await chromium.launch({ headless: true,   args: ["--no-sandbox", "--disable-setuid-sandbox"] });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();

  try {
    // Construct search URL for public discovery
    const url = `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(keywords)}&location=India&f_TPR=r86400`;
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });

    // Scroll to load more jobs
    await page.evaluate(async () => {
      for (let i = 0; i < 3; i++) {
        window.scrollBy(0, document.body.scrollHeight);
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    });

    const jobs = await page.evaluate(() => {
      const results = [];
      // Selectors for LinkedIn public job cards (regularly change, using common patterns)
      const cards = document.querySelectorAll('.base-card, .job-search-card, .base-search-card');
      
      cards.forEach((card) => {
        const titleEl = card.querySelector('.base-search-card__title, .job-search-card__title, h3');
        const companyEl = card.querySelector('.base-search-card__subtitle, .job-search-card__subtitle, h4');
        const linkEl = card.querySelector('a.base-card__full-link, a.job-search-card__link');
        const locationEl = card.querySelector('.job-search-card__location');

        if (titleEl && companyEl && linkEl) {
          results.push({
            title: titleEl.innerText.trim(),
            company: companyEl.innerText.trim(),
            link: linkEl.href,
            location: locationEl ? locationEl.innerText.trim() : null
          });
        }
      });
      return results;
    });

    console.log(`Scraper found ${jobs.length} jobs on the page.`);
    await browser.close();
    return jobs;
  } catch (err) {
    console.error("Scraping error:", err.message);
    await browser.close();
    return [];
  }
}

module.exports = scrapeJobs;
