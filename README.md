# SaaS Mecánica - Quotes Module MVP

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and set `MONGO_URI` + `JWT_SECRET`
3. `npm run dev` (starts with nodemon)

## Test Quotes API
Base: `http://localhost:3000/api/quotes`

- POST / (create quote + WhatsApp text)
- GET / (list)
- GET /:id
- PATCH /:id/status `{ "status": "approved" }`

All require `Authorization: Bearer <jwt-token>`

## JWT Example (add auth route separately)
```js
// In another route file
const jwt = require('jsonwebtoken');
app.post('/login', (req, res) => {
  // validate user...
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  res.json({ token });
});
```

Module ready for production basic.
