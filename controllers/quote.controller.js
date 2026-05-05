const QuoteService = require('../services/quote.service');

// Controller handlers - thin layer over service
class QuoteController {
  static async create(req, res) {
    try {
      const { quote, whatsappText } = await QuoteService.createQuote(req.user.id, req.body);
      res.status(201).json({
        success: true,
        data: quote,
        whatsappText
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  static async list(req, res) {
    try {
      const quotes = await QuoteService.getQuotes(req.user.id);
      res.json({
        success: true,
        data: quotes
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  static async getById(req, res) {
    try {
      const quote = await QuoteService.getQuoteById(req.user.id, req.params.id);
      res.json({
        success: true,
        data: quote
      });
    } catch (error) {
      if (error.message === 'Quote not found') {
        return res.status(404).json({
          success: false,
          message: error.message
        });
      }
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  static async updateStatus(req, res) {
    try {
      const { status } = req.body;
      const quote = await QuoteService.updateStatus(req.user.id, req.params.id, status);
      res.json({
        success: true,
        data: quote
      });
    } catch (error) {
      if (error.message === 'Quote not found') {
        return res.status(404).json({
          success: false,
          message: error.message
        });
      }
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = QuoteController;
