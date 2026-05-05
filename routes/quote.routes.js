const express = require('express');
const QuoteController = require('../controllers/quote.controller');
const auth = require('../middleware/auth');

const router = express.Router();

// All routes protected by auth middleware
router.use(auth);

// POST /quotes - Create quote
router.post('/', QuoteController.create);

// GET /quotes - List user's quotes
router.get('/', QuoteController.list);

// GET /quotes/:id - Get specific quote
router.get('/:id', QuoteController.getById);

// PATCH /quotes/:id/status - Update status
router.patch('/:id/status', QuoteController.updateStatus);

module.exports = router;
