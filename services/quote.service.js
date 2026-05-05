const Quote = require('../models/Quote');

// Service for all quotes business logic
class QuoteService {
  /**
   * Create a new quote
   * @param {string} userId - Authenticated user ID
   * @param {object} data - Quote data
   * @returns {object} Created quote with WhatsApp text
   * @throws Error if validation fails
   */
  static async createQuote(userId, data) {
    // Client validation
    if (!data.client?.name || !data.client?.phone) {
      throw new Error('Client name and phone are required');
    }

    if (!data.items || data.items.length === 0) {
      throw new Error('At least one item is required');
    }

    // Calculate total in service (business logic)
    const calculatedTotal = data.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const quoteData = {
      ...data,
      userId,
      total: calculatedTotal
    };

    const quote = new Quote(quoteData);
    await quote.save();

    const whatsappText = this.generateWhatsappText(quote);

    return {
      quote,
      whatsappText
    };
  }

  /**
   * List user's quotes
   * @param {string} userId
   * @returns {array} Quotes array
   */
  static async getQuotes(userId) {
    return Quote.find({ userId })
      .sort({ createdAt: -1 })
      .lean();
  }

  /**
   * Get quote by ID
   * @param {string} userId
   * @param {string} id
   * @returns {object} Quote
   * @throws Error if not found or unauthorized
   */
  static async getQuoteById(userId, id) {
    const quote = await Quote.findOne({ _id: id, userId });
    if (!quote) {
      throw new Error('Quote not found');
    }
    return quote;
  }

  /**
   * Update quote status
   * @param {string} userId
   * @param {string} id
   * @param {string} status
   * @returns {object} Updated quote
   * @throws Error if invalid
   */
  static async updateStatus(userId, id, status) {
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      throw new Error('Invalid status');
    }

    const quote = await Quote.findOneAndUpdate(
      { _id: id, userId },
      { status },
      { new: true }
    );

    if (!quote) {
      throw new Error('Quote not found');
    }

    return quote;
  }

  /**
   * Generate WhatsApp shareable text
   */
  static generateWhatsappText(quote) {
    const itemsText = quote.items.map(item => 
      `${item.name} x${item.quantity} - $${item.price * item.quantity}`
    ).join('\n');

    return `Cotización:

${itemsText}

Total: $${quote.total}

¿Autoriza el trabajo?`;
  }
}

module.exports = QuoteService;
