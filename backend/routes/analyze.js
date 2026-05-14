const express = require('express');
const router = express.Router();
const { analyzeFeedback } = require('../controllers/analyzeController');

// POST /api/analyze
router.post('/', analyzeFeedback);

module.exports = router;
