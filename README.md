# AI Job Outreach Automation - Frontend Dashboard

This is the Angular reporting dashboard for the AI Job Outreach platform. It provides a modern, fast, and responsive user interface for viewing accumulated job leads, monitoring outreach statuses, and manually triggering the Playwright scraper.

## Tech Stack
- **Angular 19**: Component-based UI framework.
- **Tailwind CSS**: Utility-first CSS framework for styling, dark mode, and responsive design.
- **RxJS**: Reactive programming for handling API requests.

## Prerequisites
- Node.js (v18+)
- Angular CLI (can be run via `npx @angular/cli`)
- The Backend API must be running for data to populate.

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run the Development Server**
   ```bash
   npm start
   ```
   Or explicitly using the Angular CLI:
   ```bash
   npx ng serve
   ```
   Navigate your browser to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Environment Configuration
The frontend expects to communicate with the backend at `http://localhost:5000/api`.
If you deploy the application, you can update the API Endpoint URLs in:
- `src/environments/environment.ts` (Local Development)
- `src/environments/environment.development.ts` (Production / Build)

## Features
- **Dashboard Summary**: View aggregate statistics (Total Scraped, Contacted, Skipped).
- **Manual Automation Trigger**: A button to dispatch a `POST /api/jobs/scrape` request to the backend, invoking Playwright on-demand.
- **Job Flow Tracking**: A sleek data table displaying all historical jobs and indicating which stage of the outreach funnel they are currently in.
