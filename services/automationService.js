const scrapeJobs = require("../scrapers/linkedinScraper");
const { Job, Outreach } = require("../models/index");
const generateMessage = require("./aiMessage");
const sendEmail = require("./emailService");

async function runAutomation(keywords = "nodejs") {
  console.log(`Running job automation for keywords: "${keywords}"...`);
  try {
    const scrapedJobs = await scrapeJobs(keywords);
    console.log(`Scraper found ${scrapedJobs.length} potential jobs.`);

    // Save to DB
    let newJobsCount = 0;
    for (const jobData of scrapedJobs) {
      // Find or create to prevent duplicates based on link
      const [job, created] = await Job.findOrCreate({
        where: { job_link: jobData.link || "" },
        defaults: {
          title: jobData.title,
          company: jobData.company,
          location: jobData.location || null,
        }
      });
      if (created) newJobsCount++;
    }
    console.log("New jobs saved:", newJobsCount);

    // Retrieve unprocessed jobs
    const newJobs = await Job.findAll({ where: { status: 'NEW' } });

    for (const job of newJobs) {
      let recipientEmail = job.hr_email;

      // Fallback: If no email found, use hr@companyname.in as requested by the user
      if (!recipientEmail) {
        const cleanCompanyName = job.company.toLowerCase().replace(/[^a-z0-9]/g, '');
        recipientEmail = `hr@${cleanCompanyName}.in`;
        console.log(`No HR email for ${job.company}, using fallback: ${recipientEmail}`);
      }

      try {
        // Generate AI Email
        const message = await generateMessage(job.company, job.title);

        // Save outreach to DB
        const outreach = await Outreach.create({
          job_id: job.id,
          message
        });

        // Send Email via Nodemailer using either found or fallback email
        await sendEmail(recipientEmail, `Application for ${job.title} role at ${job.company}`, message);

        // Update DB Status
        outreach.email_sent = true;
        await outreach.save();

        job.status = 'CONTACTED';
        await job.save();

        console.log(`Successfully reached out for job: ${job.title} at ${job.company} via ${recipientEmail}`);
      } catch (error) {
        console.error(`Failed outreach for job ${job.id} (${job.company}):`, error.message);
        // We mark as SKIPPED_NO_EMAIL if outreach failed (e.g. invalid fallback or service error)
        job.status = 'SKIPPED_NO_EMAIL';
        await job.save();
      }
    }
    console.log("Job automation run complete.");
    return { success: true, newJobsFound: newJobsCount, processedQueue: newJobs.length };
  } catch (error) {
    console.error("Error in job automation:", error);
    throw error;
  }
}

async function resendJobEmail(jobId) {
  console.log(`Manually triggering resend for job ID: ${jobId}`);
  try {
    const job = await Job.findByPk(jobId);
    if (!job) throw new Error("Job not found");

    let recipientEmail = job.hr_email;
    if (!recipientEmail) {
      const cleanCompanyName = job.company.toLowerCase().replace(/[^a-z0-9]/g, '');
      recipientEmail = `hr@${cleanCompanyName}.in`;
      console.log(`Using fallback for resend: ${recipientEmail}`);
    }

    console.log("comes for the message");
    const message = await generateMessage(job.company, job.title);

    console.log(`message is ${message}`)

    console.log("comes for the outreach");

    // Find existing outreach or create new
    let outreach = await Outreach.findOne({ where: { job_id: jobId } });
    if (outreach) {
      outreach.message = message;
      await outreach.save();
    } else {
      outreach = await Outreach.create({ job_id: job.id, message });
    }

    await sendEmail(recipientEmail, `Application for ${job.title} role at ${job.company}`, message);

    outreach.email_sent = true;
    await outreach.save();

    job.status = 'CONTACTED';
    await job.save();

    console.log(`Resend successful for job ${jobId} via ${recipientEmail}`);
    return { success: true, recipientEmail };
  } catch (error) {
    console.error(`Resend failed for job ${jobId}:`, error.message);
    throw error;
  }
}

module.exports = { runAutomation, resendJobEmail };
