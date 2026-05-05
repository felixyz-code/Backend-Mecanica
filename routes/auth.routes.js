const express = require('express');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const router = express.Router();

// Mock login for testing quotes (replace with real User model)
router.post('/login', async (req, res) => {
  try {
    // Mock credentials - in real: validate email/password w/ bcrypt + User.find
    const { email, password } = req.body;
    if (email === 'test@taller.com' && password === '123') {
      const userId = new mongoose.Types.ObjectId(); // Real: user._id
      const token = jwt.sign({ id: userId.toString() }, process.env.JWT_SECRET, { expiresIn: '1h' });
      return res.json({ 
        success: true, 
        token, 
        user: { id: userId, email } 
      });
    }
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
