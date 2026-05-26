# Premium Trades Landing Page Template

A state-of-the-art, responsive React + TypeScript + Vite landing page designed for Trades companies (plumbers, builders, electricians), built with high-fidelity custom visual assets, smooth micro-animations, dynamic review carousels, and a centralized configuration system.

---

## 🚀 Lead Capture System (Zapier Webhooks Integration)

This system provides a robust lead capture solution using **Zapier Webhooks** as an integration layer. It completely avoids:
- Cloud console configuration and API key billing limits.
- Complex server-side scripting or form handler permissions.

### How It Works
1. A user fills out the quote form on the landing page.
2. The frontend validates fields, populates hidden metadata (Page URL and UTM Campaign parameters), parses the user agent, and submits the payload directly to your Zapier Webhook URL.
3. Zapier catches the payload and routes it dynamically to your destination tools (e.g., appends a row to Google Sheets, sends email notifications to the client, or logs a lead in their CRM).

---

## 🛠️ Step-by-Step Setup Guide

Follow these steps to deploy your Zapier connection:

### 1. Set Up Your Zap in Zapier
1. Log into your **Zapier** account.
2. Click **Create Zap**.
3. Choose **Webhooks by Zapier** as the Trigger application.
4. Select **Catch Hook** as the Event and click **Continue**.
5. Copy the generated **Webhook URL**.
6. Click **Test trigger** in Zapier (submit a test request from the website to populate the fields in Zapier).

### 2. Map Actions in Zapier
1. **Google Sheets**:
   - Add a step to your Zap pointing to **Google Sheets**.
   - Select **Create Spreadsheet Row**, link your Google Sheet, and map the fields (`name`, `phone`, `postcode`, `serviceNeeded`, `urgent`, `message`, `utm_campaign`, etc.) to the spreadsheet columns.
2. **Email Alerts (Gmail / Email by Zapier)**:
   - Add a step to send an email to the client with the lead details.

### 3. Connect the Webhook to Your Frontend
1. Open the [siteFeatures.ts](file:///Users/j.ndlovu/Library/Mobile%20Documents/com~apple~CloudDocs/OVU_Projects/Feeney_Plumbing/src/config/siteFeatures.ts) file.
2. Update the `zapierWebhookUrl` field or define it as an environment variable in a `.env` file at the root of the project:
   ```env
   VITE_ZAPIER_WEBHOOK_URL=https://hooks.zapier.com/hooks/catch/XXXXXX/YYYYYY/
   ```
3. Run the site locally with `npm run dev` to verify!

---

## ⚙️ Centralized Feature Toggles

The codebase features a centralized toggle system located at [siteFeatures.ts](file:///Users/j.ndlovu/Library/Mobile%20Documents/com~apple~CloudDocs/OVU_Projects/Feeney_Plumbing/src/config/siteFeatures.ts) that allows you to instantly toggle features on or off without code rebuilds:

- `quoteForm`: Enables the interactive lead request form. If disabled, a premium "Phone-Only Call Fallback Card" is displayed.
- `phoneOnlyMode`: Toggles standard site layout. When active, removes quote buttons in headers/footers and routes all users to the phone numbers.
- `twilioNotification`: Reserved for SMS lead alerts.
- `previewMode`: Toggles the development preview mode. When active, overlays a floating warning banner at the top of the viewport and a screen-spanning unlicensed watermark grid to prevent unauthorized commercial deployment without restricting navigation/interactions testing.
- `checkatradeBadge` / `myBuilderBadge` / `googleReviewsBadge`: Controls the visibility of specific review trust row badges.

---

## 🛡️ Anti-Spam & Security Highlights
- **Invisible Honeypot Check**: An off-screen input labeled `website` is added to the form. It is completely invisible to human users but filled by scrapers. If a scraper populates it, the lead is stored in the sheet but marked with `Spam Flag = Yes` so you can filter it out.
- **Validation Limits**: Strict size and character limits are applied to all fields (e.g., 80 chars for name, 1000 for messages) to prevent database bloating.
- **XSS Protection**: Inputs are thoroughly stripped of script, iframe, and other common injection strings before append operations.

---

## 📈 Future Premium Upgrades
- **SMS Alerts (Twilio)**: Add instant text message alerts when a new request is logged so the client can react in seconds.
- **CRM Integration**: Directly sink leads into HubSpot, Salesforce, or Jobber.
- **Analytics & Tracking**: Track conversions, pixel impressions, and campaign performances.
