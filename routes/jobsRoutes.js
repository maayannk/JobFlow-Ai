const express = require('express');
const router = express.Router();
const { getJobs, triggerScrape, resendEmail, getSystemHealth } = require('../controllers/jobsController');

router.get('/treasury', getJobs);
router.post('/discovery/initiate', triggerScrape);
router.post('/dispatch/re-dispatch/:id', resendEmail);
router.get('/system/health', getSystemHealth);

module.exports = router;

