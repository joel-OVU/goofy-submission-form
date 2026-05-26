import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const URL = 'http://localhost:5173';
const SCREENSHOT_DIR = process.env.SCREENSHOT_DIR || path.join(process.cwd(), 'screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runBrowserTest() {
  console.log("Starting Browser Validation...");
  console.log("Navigating to local dev server:", URL);

  const chromePath = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  console.log("Using browser at:", chromePath);

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 1000 });

  // Log all network requests targeting Zapier Webhooks or Google Script
  page.on('request', request => {
    const url = request.url();
    if (url.includes('zapier.com') || url.includes('google.com') || url.includes('googleusercontent.com')) {
      console.log(`\n--- [Network Request] ${request.method()} ---`);
      console.log(`URL: ${url}`);
      console.log(`Headers:`, JSON.stringify(request.headers(), null, 2));
      console.log(`Payload:`, request.postData());
    }
  });

  page.on('response', async response => {
    const url = response.url();
    if (url.includes('zapier.com') || url.includes('google.com') || url.includes('googleusercontent.com')) {
      console.log(`\n--- [Network Response] ${response.status()} ---`);
      console.log(`URL: ${url}`);
      try {
        const text = await response.text();
        console.log(`Response Body:`, text);
      } catch (e) {
        console.log(`Response Body (unreadable or empty)`);
      }
    }
  });

  try {
    // 1. Navigate to Page
    await page.goto(URL, { waitUntil: 'networkidle2' });
    console.log("Page loaded successfully.");
    
    // Scroll to the quote form section
    await page.evaluate(() => {
      const el = document.getElementById('quote');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
    });
    await delay(1000); // Wait for scroll animation to settle

    // Take screenshot of initial state
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '1_initial_form.png') });
    console.log("Captured: 1_initial_form.png");

    const phoneInputSelector = 'input[name="phone"]';
    const isFormEnabled = await page.evaluate(sel => {
      return !!document.querySelector(sel);
    }, phoneInputSelector);

    if (isFormEnabled) {
      console.log("Quote form is enabled. Executing interactive validation and submission tests...");

      // 2. Test Phone Numeric Character Filtering
      console.log("Testing number field character filtering (typing 'test')...");
      
      // Attempt to type alphabetic characters into phone
      await page.type(phoneInputSelector, 'test');
      
      // Read the value of the phone input to verify if our filter stripped them
      const phoneValueAfterInvalid = await page.evaluate(sel => {
        return document.querySelector(sel).value;
      }, phoneInputSelector);
      
      console.log(`Phone input value after typing 'test': "${phoneValueAfterInvalid}" (Expected: "")`);
      
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, '2_typing_invalid_phone.png') });
      console.log("Captured: 2_typing_invalid_phone.png");

      // 3. Fill out valid data
      console.log("Filling form with valid test data...");
      
      // Clear and type valid name
      await page.type('input[name="name"]', 'Browser Integration Tester');
      
      // Type valid phone number
      await page.type(phoneInputSelector, '+44 7987 654321');
      
      // Type postcode
      await page.type('input[name="postcode"]', 'FY2 2BB');
      
      // Select service dropdown
      await page.select('select[name="serviceNeeded"]', 'Leak Detection');
      
      // Toggle urgent emergency button
      const urgentButtonSelector = 'button[type="button"]'; // the urgent toggle button
      await page.click(urgentButtonSelector);
      console.log("Toggled emergency urgency flag.");
      
      // Fill message
      await page.type('textarea[name="message"]', 'Automated browser validation run checking CORS redirects and sheets output.');

      await page.screenshot({ path: path.join(SCREENSHOT_DIR, '3_form_filled.png') });
      console.log("Captured: 3_form_filled.png");

      // 4. Submit the Form
      console.log("Submitting the form...");
      
      // Click submit button
      const submitButtonSelector = 'button[type="submit"]';
      await page.click(submitButtonSelector);
      
      // Wait for response or status transitions
      console.log("Waiting for submission process to resolve...");
      await delay(5000); // Allow time for request dispatch, redirect, and state updates
      
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, '4_submission_result.png') });
      console.log("Captured: 4_submission_result.png");
      
      // Read current status screen contents to verify behavior
      const finalUIState = await page.evaluate(() => {
        const quoteSection = document.getElementById('quote');
        return quoteSection ? quoteSection.innerText : 'Quote section not found';
      });
      
      console.log("\n--- Final UI State on Form ---\n", finalUIState);
    } else {
      console.log("Quote form is disabled. Executing Fallback Call Card checks...");

      // Read fallback card elements to verify text and CTA button
      const fallbackUIState = await page.evaluate(() => {
        const quoteSection = document.getElementById('quote');
        const ctaButton = quoteSection ? quoteSection.querySelector('a[href^="tel:"]') : null;
        return {
          text: quoteSection ? quoteSection.innerText : 'Quote section not found',
          hasCallCta: !!ctaButton,
          ctaHref: ctaButton ? ctaButton.getAttribute('href') : null
        };
      });

      console.log("\n--- Fallback UI State ---\n", JSON.stringify(fallbackUIState, null, 2));

      if (!fallbackUIState.hasCallCta) {
        throw new Error("Fallback Call CTA is missing or not a direct tel link.");
      }
      console.log(`Fallback checks passed. Call CTA targets: ${fallbackUIState.ctaHref}`);

      // Save a distinct fallback card screenshot for verification records
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'fallback_card_active.png') });
      console.log("Captured: fallback_card_active.png");
    }

  } catch (err) {
    console.error("Browser validation test encountered an error:", err);
  } finally {
    await browser.close();
    console.log("Browser closed. Validation complete.");
  }
}

runBrowserTest();
