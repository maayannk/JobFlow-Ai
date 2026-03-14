const { Job, Outreach } = require("../models");
const { runAutomation, resendJobEmail } = require("../services/automationService");
const os = require('os');

// @desc    Get system health telemetry
// @route   GET /api/system/health
exports.getSystemHealth = async (req, res) => {
  try {
    const uptime = os.uptime();
    const totalMem = os.totalmem();
    const freeMem = os.freemem();
    const cpuUsage = os.loadavg()[0]; // 1 min average
    
    // Calculate discoveries for last 4 days
    const daysHistory = [];
    const sequelize = require('sequelize');
    const { Op } = sequelize;
    
    for (let i = 3; i >= 0; i--) {
      const start = new Date();
      start.setHours(0, 0, 0, 0);
      start.setDate(start.getDate() - i);
      
      const end = new Date(start);
      end.setHours(23, 59, 59, 999);
      
      const count = await Job.count({
        where: {
          created_at: {
            [Op.between]: [start, end]
          }
        }
      });
      
      daysHistory.push({
        date: start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        count: count
      });
    }

    const recentCount = daysHistory[3].count;

    res.status(200).json({
      cpu: (cpuUsage * 10).toFixed(1),
      memory: {
        total: (totalMem / (1024 * 1024 * 1024)).toFixed(1),
        used: ((totalMem - freeMem) / (1024 * 1024 * 1024)).toFixed(1),
        percentage: (((totalMem - freeMem) / totalMem) * 100).toFixed(1)
      },
      uptime: (uptime / 3600).toFixed(1),
      scrapeRate: (recentCount / 24).toFixed(1),
      daysHistory: daysHistory,
      status: 'OPTIMAL'
    });
  } catch (error) {
    res.status(500).json({ message: "Health check failed", error: error.message });
  }
};

// @desc    Get all jobs from treasury
// @route   GET /api/treasury
exports.getJobs = async (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit) : null;
    
    const queryOptions = {
      include: [
        {
          model: Outreach,
          attributes: ['id', 'email_sent', 'response'],
        },
      ],
      order: [['created_at', 'DESC']],
    };

    if (limit) {
      queryOptions.limit = limit;
    }

    const jobs = await Job.findAll(queryOptions);
    res.status(200).json(jobs);
  } catch (error) {
    console.error("Failed to fetch jobs:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Initiate discovery protocol (Playwright scraper)
// @route   POST /api/discovery/initiate
exports.triggerScrape = async (req, res) => {
  try {
    const { keywords } = req.body;
    const result = await runAutomation(keywords || "MERN MEAN stack developer");
    res.status(200).json({ message: "Discovery & Outreach completed", ...result });
  } catch (error) {
    console.error("Manual scrape failed:", error);
    res.status(500).json({ message: "Scraping failed", error: error.message });
  }
};

// @desc    Re-dispatch outreach protocol for a specific job
// @route   POST /api/dispatch/re-dispatch/:id
exports.resendEmail = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await resendJobEmail(id);
    res.status(200).json({ message: "Outreach protocol re-dispatched successfully", ...result });
  } catch (error) {
    console.error("Resend failed:", error);
    res.status(500).json({ message: "Resend failed", error: error.message });
  }
};

