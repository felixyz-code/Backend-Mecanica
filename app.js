require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const quoteRoutes = require('./routes/quote.routes');
const authRoutes = require('./routes/auth.routes');

const app = express();

app.use(cors());
app.use(express.json());

// rutas
app.use('/api/auth', authRoutes);
app.use('/api/quotes', quoteRoutes);  // Prefixed as /api/quotes for consistency

// conexión DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(3000, () => {
      console.log('Server running on http://localhost:3000');
      console.log('Quotes API ready at http://localhost:3000/api/quotes');
    });
  })
  .catch(err => console.error('DB connection error:', err));

module.exports = app;
