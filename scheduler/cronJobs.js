const cron = require("node-cron");
const { runAutomation } = require("../services/automationService");

// Runs every day at 9:00 AM
cron.schedule("0 9 * * *", async () => {
  console.log("Cron Job Triggered: Running job automation (MERN/MEAN search)...");
  try {
    await runAutomation("MERN MEAN stack developer");
  } catch (error) {
    console.error("Cron Job Error:", error);
  }
});
