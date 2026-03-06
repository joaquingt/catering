/**
 * Monrose Catering Too - Wix Image Scraper
 *
 * Scrapes images from the Wix-based website using Playwright,
 * downloads high-resolution versions, and organizes them into /public/images/.
 *
 * Strategy: Extract Wix media IDs from all image sources, then construct
 * high-resolution download URLs from those IDs.
 */

const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const https = require("https");
const http = require("http");

const OUTPUT_DIR = path.resolve(__dirname, "../public/images");

const PAGES = [
  { url: "https://www.monrosecateringtoo.com", name: "home" },
  { url: "https://www.monrosecateringtoo.com/services-5", name: "services" },
  { url: "https://www.monrosecateringtoo.com/gallery", name: "gallery" },
  { url: "https://www.monrosecateringtoo.com/blog", name: "blog" },
];

// Patterns to skip (icons, system images, tiny assets)
const SKIP_PATTERNS = [
  /favicon/i,
  /\.svg$/i,
  /1x1/,
  /spacer/i,
  /transparent\.png/i,
  /data:image/,
  /wix-bolt/i,
  /parastorage\.com/i,
  /wixstatic\.com\/services/i,
  /editor\.wix\.com/i,
];

function shouldSkipUrl(url) {
  return SKIP_PATTERNS.some((pattern) => pattern.test(url));
}

/**
 * Extract the Wix media ID and original extension from a wixstatic URL.
 * E.g.: "https://static.wixstatic.com/media/2c9cd1_f257a091b8644b49829367f92c4864d5~mv2.jpeg/v1/fill/..."
 *   -> { mediaId: "2c9cd1_f257a091b8644b49829367f92c4864d5~mv2", ext: "jpeg" }
 */
function extractWixMediaId(url) {
  const match = url.match(
    /wixstatic\.com\/media\/([a-f0-9_~]+(?:~mv2)?)\.(jpg|jpeg|png|gif|webp)/i
  );
  if (match) {
    return { mediaId: match[1], ext: match[2].toLowerCase() };
  }
  return null;
}

/**
 * Construct a high-resolution Wix CDN URL from a media ID.
 */
function buildHighResUrl(mediaId, ext) {
  // Request a large fill with high quality
  return `https://static.wixstatic.com/media/${mediaId}.${ext}/v1/fill/w_1920,h_1280,al_c,q_90/${mediaId}.${ext}`;
}

/**
 * Construct a medium-resolution Wix CDN URL (fallback).
 */
function buildMedResUrl(mediaId, ext) {
  return `https://static.wixstatic.com/media/${mediaId}.${ext}/v1/fill/w_800,h_600,al_c,q_85/${mediaId}.${ext}`;
}

/**
 * Download an image from a URL to a local file path.
 */
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith("https") ? https : http;
    const request = protocol.get(url, { timeout: 30000 }, (response) => {
      // Follow redirects
      if (
        response.statusCode >= 300 &&
        response.statusCode < 400 &&
        response.headers.location
      ) {
        downloadImage(response.headers.location, filepath)
          .then(resolve)
          .catch(reject);
        return;
      }

      if (response.statusCode !== 200) {
        reject(new Error(`HTTP ${response.statusCode}`));
        return;
      }

      const contentType = response.headers["content-type"] || "";
      if (!contentType.startsWith("image/")) {
        reject(new Error(`Not an image: ${contentType}`));
        return;
      }

      const file = fs.createWriteStream(filepath);
      response.pipe(file);
      file.on("finish", () => {
        file.close();
        resolve(filepath);
      });
      file.on("error", (err) => {
        fs.unlink(filepath, () => {});
        reject(err);
      });
    });

    request.on("error", reject);
    request.on("timeout", () => {
      request.destroy();
      reject(new Error("Timeout"));
    });
  });
}

/**
 * Validate that a string is a proper HTTP(S) URL.
 */
function isValidUrl(str) {
  try {
    const u = new URL(str);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Scroll the full page to trigger lazy loading.
 */
async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 400;
      const timer = setInterval(() => {
        window.scrollBy(0, distance);
        totalHeight += distance;
        if (totalHeight >= document.body.scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 150);
    });
  });
  await page.waitForTimeout(3000);
}

/**
 * Extract all wixstatic image URLs from a page using multiple strategies.
 */
async function extractAllImageUrls(page) {
  const urls = new Set();

  // 1) All <img> src and data-src
  const imgUrls = await page.evaluate(() => {
    const results = [];
    document.querySelectorAll("img").forEach((img) => {
      if (img.src) results.push(img.src);
      const dataSrc = img.getAttribute("data-src");
      if (dataSrc) results.push(dataSrc);
      // srcset entries
      if (img.srcset) {
        img.srcset.split(",").forEach((part) => {
          const url = part.trim().split(/\s+/)[0];
          if (url) results.push(url);
        });
      }
    });
    return results;
  });
  imgUrls.forEach((u) => urls.add(u));

  // 2) CSS background images
  const bgUrls = await page.evaluate(() => {
    const results = [];
    document.querySelectorAll("*").forEach((el) => {
      const style = window.getComputedStyle(el);
      const bg = style.backgroundImage;
      if (bg && bg !== "none") {
        const matches = bg.matchAll(/url\(["']?(.*?)["']?\)/g);
        for (const m of matches) {
          if (m[1]) results.push(m[1]);
        }
      }
    });
    return results;
  });
  bgUrls.forEach((u) => urls.add(u));

  // 3) Wix gallery data attributes and custom elements
  const galleryUrls = await page.evaluate(() => {
    const results = [];
    // data attributes
    document
      .querySelectorAll(
        "[data-image-uri], [data-src], [data-pin-media], [data-img-url]"
      )
      .forEach((el) => {
        [
          "data-image-uri",
          "data-src",
          "data-pin-media",
          "data-img-url",
        ].forEach((attr) => {
          const val = el.getAttribute(attr);
          if (val) results.push(val);
        });
      });
    // wow-image and wix-image custom elements
    document.querySelectorAll("wow-image img, wix-image img").forEach((el) => {
      if (el.src) results.push(el.src);
    });
    // Gallery hook selectors
    document
      .querySelectorAll('[data-hook="gallery-item-image-img"]')
      .forEach((el) => {
        if (el.src) results.push(el.src);
      });
    return results;
  });
  galleryUrls.forEach((u) => urls.add(u));

  // 4) Regex scan of page HTML for wixstatic media URLs
  const htmlUrls = await page.evaluate(() => {
    const html = document.documentElement.innerHTML;
    const regex =
      /https?:\/\/static\.wixstatic\.com\/media\/[a-f0-9_~]+(?:~mv2)?\.[a-z]+/gi;
    return html.match(regex) || [];
  });
  htmlUrls.forEach((u) => urls.add(u));

  // Filter: only valid URLs, skip system images
  return [...urls].filter((u) => isValidUrl(u) && !shouldSkipUrl(u));
}

async function main() {
  console.log("=== Monrose Catering Too - Image Scraper ===\n");
  console.log(`Output directory: ${OUTPUT_DIR}`);

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  console.log("\nLaunching browser...");
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  });

  // Collect unique media IDs per page
  const pageMediaIds = {};
  const seenMediaIds = new Set();

  for (const { url, name } of PAGES) {
    console.log(`\n--- Scraping: ${name} (${url}) ---`);
    const page = await context.newPage();
    pageMediaIds[name] = [];

    // Also capture network image responses
    const networkUrls = new Set();
    page.on("response", (response) => {
      const reqUrl = response.url();
      const ct = response.headers()["content-type"] || "";
      if (ct.startsWith("image/") && reqUrl.includes("wixstatic.com")) {
        networkUrls.add(reqUrl);
      }
    });

    try {
      await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
      console.log(`  Page loaded. Scrolling to trigger lazy loading...`);
      await autoScroll(page);
      await page.waitForTimeout(2000);

      // Extract all image URLs
      const domUrls = await extractAllImageUrls(page);

      // Merge with network URLs
      const allUrls = new Set([...domUrls, ...networkUrls]);
      console.log(
        `  Found ${allUrls.size} unique URLs (DOM: ${domUrls.length}, Network: ${networkUrls.size})`
      );

      // Extract unique media IDs
      for (const u of allUrls) {
        const info = extractWixMediaId(u);
        if (info && !seenMediaIds.has(info.mediaId)) {
          seenMediaIds.add(info.mediaId);
          pageMediaIds[name].push(info);
        }
      }

      console.log(
        `  Unique new media IDs: ${pageMediaIds[name].length}`
      );
    } catch (err) {
      console.error(`  Error scraping ${name}: ${err.message}`);
    } finally {
      await page.close();
    }
  }

  await browser.close();
  console.log("\nBrowser closed. Starting downloads...\n");

  // Download all images at high resolution
  const downloaded = [];

  for (const [pageName, mediaIds] of Object.entries(pageMediaIds)) {
    if (mediaIds.length === 0) {
      console.log(`No images to download from '${pageName}'.`);
      continue;
    }
    console.log(
      `\nDownloading ${mediaIds.length} images from '${pageName}'...`
    );

    for (let i = 0; i < mediaIds.length; i++) {
      const { mediaId, ext } = mediaIds[i];
      const filename = `raw-${pageName}-${i + 1}.${ext}`;
      const filepath = path.join(OUTPUT_DIR, filename);

      // Try high-res, then medium-res, then raw media URL
      const urlsToTry = [
        buildHighResUrl(mediaId, ext),
        buildMedResUrl(mediaId, ext),
        `https://static.wixstatic.com/media/${mediaId}.${ext}`,
      ];

      let success = false;
      for (const tryUrl of urlsToTry) {
        try {
          await downloadImage(tryUrl, filepath);
          const stats = fs.statSync(filepath);
          const sizeKB = (stats.size / 1024).toFixed(1);

          if (stats.size < 3000) {
            fs.unlinkSync(filepath);
            continue;
          }

          console.log(`  [OK] ${filename} (${sizeKB}KB)`);
          downloaded.push({
            filename,
            filepath,
            page: pageName,
            mediaId,
            ext,
            sizeKB: parseFloat(sizeKB),
          });
          success = true;
          break;
        } catch {
          // Try next URL
          if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
        }
      }

      if (!success) {
        console.log(`  [FAIL] ${filename} (${mediaId}.${ext})`);
      }
    }
  }

  // Summary
  console.log("\n=== Download Summary ===");
  console.log(`Total images downloaded: ${downloaded.length}`);
  console.log(`Location: ${OUTPUT_DIR}\n`);

  // Organize key images
  console.log("=== Organizing Key Images ===\n");

  // Sort by file size descending (largest = highest quality)
  const sorted = [...downloaded].sort((a, b) => b.sizeKB - a.sizeKB);

  // Hero image: largest home image
  const homeImages = sorted.filter((d) => d.page === "home");
  if (homeImages.length > 0) {
    const hero = homeImages[0];
    const heroPath = path.join(OUTPUT_DIR, `hero-catering.${hero.ext}`);
    fs.copyFileSync(hero.filepath, heroPath);
    console.log(
      `  hero-catering.${hero.ext} <- ${hero.filename} (${hero.sizeKB}KB)`
    );
  }

  // Gallery images
  const galleryImages = sorted.filter((d) => d.page === "gallery");
  galleryImages.forEach((img, i) => {
    const gPath = path.join(OUTPUT_DIR, `gallery-${i + 1}.${img.ext}`);
    fs.copyFileSync(img.filepath, gPath);
    console.log(
      `  gallery-${i + 1}.${img.ext} <- ${img.filename} (${img.sizeKB}KB)`
    );
  });

  // If no gallery images were found on the gallery page,
  // use home/services images as gallery
  if (galleryImages.length === 0) {
    console.log("\n  No gallery-page images found. Using home/services as gallery...");
    const galleryCandidates = sorted.filter(
      (d) => d.page === "home" || d.page === "services"
    );
    galleryCandidates.slice(0, 12).forEach((img, i) => {
      const gPath = path.join(OUTPUT_DIR, `gallery-${i + 1}.${img.ext}`);
      fs.copyFileSync(img.filepath, gPath);
      console.log(
        `  gallery-${i + 1}.${img.ext} <- ${img.filename} (${img.sizeKB}KB)`
      );
    });
  }

  // About images
  const aboutCandidates = sorted.filter(
    (d) => d.page === "home" || d.page === "services"
  );
  if (aboutCandidates.length > 1) {
    const aboutStory = aboutCandidates[1];
    const aboutPath = path.join(
      OUTPUT_DIR,
      `about-story.${aboutStory.ext}`
    );
    fs.copyFileSync(aboutStory.filepath, aboutPath);
    console.log(
      `  about-story.${aboutStory.ext} <- ${aboutStory.filename} (${aboutStory.sizeKB}KB)`
    );
  }
  if (aboutCandidates.length > 2) {
    const aboutChef = aboutCandidates[2];
    const chefPath = path.join(OUTPUT_DIR, `about-chef.${aboutChef.ext}`);
    fs.copyFileSync(aboutChef.filepath, chefPath);
    console.log(
      `  about-chef.${aboutChef.ext} <- ${aboutChef.filename} (${aboutChef.sizeKB}KB)`
    );
  }

  // Home images (non-hero)
  homeImages.slice(1).forEach((img, i) => {
    const homePath = path.join(OUTPUT_DIR, `home-${i + 1}.${img.ext}`);
    fs.copyFileSync(img.filepath, homePath);
    console.log(
      `  home-${i + 1}.${img.ext} <- ${img.filename} (${img.sizeKB}KB)`
    );
  });

  // Services images
  const servicesImages = sorted.filter((d) => d.page === "services");
  servicesImages.forEach((img, i) => {
    const svcPath = path.join(OUTPUT_DIR, `services-${i + 1}.${img.ext}`);
    if (!fs.existsSync(svcPath)) {
      fs.copyFileSync(img.filepath, svcPath);
      console.log(
        `  services-${i + 1}.${img.ext} <- ${img.filename} (${img.sizeKB}KB)`
      );
    }
  });

  // Clean up raw files
  console.log("\n  Cleaning up raw files...");
  const rawFiles = fs
    .readdirSync(OUTPUT_DIR)
    .filter((f) => f.startsWith("raw-"));
  rawFiles.forEach((f) => {
    fs.unlinkSync(path.join(OUTPUT_DIR, f));
  });
  console.log(`  Removed ${rawFiles.length} raw files.`);

  // Final listing
  console.log("\n=== All Files in /public/images/ ===");
  const allFiles = fs
    .readdirSync(OUTPUT_DIR)
    .filter((f) => !f.startsWith("."))
    .sort();
  allFiles.forEach((f) => {
    const stats = fs.statSync(path.join(OUTPUT_DIR, f));
    console.log(`  ${f} (${(stats.size / 1024).toFixed(1)}KB)`);
  });

  console.log(`\nTotal files: ${allFiles.length}`);
  console.log("Done!");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
