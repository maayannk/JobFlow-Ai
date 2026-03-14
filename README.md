# AI Job Outreach Automation - Backend API

This is the Node.js backend for the AI Job Outreach platform. It is responsible for orchestrating the Playwright web scraper, saving job leads to a PostgreSQL database, generating AI outreach emails, and sending those emails via Nodemailer.

## Tech Stack
- **Node.js** & **Express**: Web server and API routing.
- **PostgreSQL** & **Sequelize ORM**: Relational database mapping and storage.
- **Playwright**: Headless browser automation for scraping LinkedIn jobs.
- **Nodemailer**: SMTP client for sending outbound emails to recruiters.
- **node-cron**: Scheduled task runner to execute the automation automatically.

## Prerequisites
- Node.js (v18+)
- PostgreSQL Server
- A Gmail account with an "App Password"

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   Create a `.env` file in this directory based on the following template (this should match your `.env`):
   ```env
   PORT=5000
   DB_USER=postgres
   DB_HOST=localhost
   DB_NAME=jobautomation
   DB_PASSWORD=password
   DB_PORT=5432
   EMAIL=yourgmail@gmail.com
   APP_PASSWORD=gmailapppassword
   ```

3. **Initialize Database**
   Connect to your local Postgres server and run:
   ```sql
   CREATE DATABASE jobautomation;
   ```
   *Note: Sequelize will automatically create and sync all tables (jobs and outreach) when the server starts.*

4. **Run the Application**
   ```bash
   node server.js
   ```
   - The API will start on `http://localhost:5000`.
   - The background Cron Job will automatically run every day at 9:00 AM.

## API Endpoints
- `GET /api/jobs`: Fetches all processed job records including their outreach status.
- `POST /api/jobs/scrape`: Manually triggers the automation to scrape, save, and email new jobs immediately.
