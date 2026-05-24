# CAPstoned

A premium, high-end headwear e-commerce website built with Next.js, Tailwind CSS, and Framer Motion.

## Features

- **Premium UI/UX**: Dark aesthetic with gold accents and smooth animations.
- **Responsive Design**: Fully optimized for Desktop, Tablet, and Mobile.
- **Order System**: Integrated order form that syncs with a spreadsheet.
- **Modern Tech Stack**: Next.js 14+, TypeScript, Tailwind CSS, Framer Motion.

## Spreadsheet Integration

To link the order form to a spreadsheet (Google Sheets):

1. **Option A: Webhook (Easiest)**
   - Use a service like [Zapier](https://zapier.com) or [Make.com](https://make.com).
   - Create a "Catch Webhook" trigger.
   - Add a "Google Sheets: Create Spreadsheet Row" action.
   - Copy the Webhook URL and paste it in your `.env` file as `SPREADSHEET_WEBHOOK_URL`.

2. **Option B: Google Apps Script**
   - Create a new Google Sheet.
   - Go to `Extensions` > `Apps Script`.
   - Paste a script that handles `doPost(e)` and appends data to the sheet.
   - Deploy as a Web App and use the URL as `SPREADSHEET_WEBHOOK_URL`.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in your webhook URL:
   ```bash
   cp .env.example .env
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) to see the result.
