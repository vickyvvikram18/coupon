require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Setup PostgreSQL pool using DATABASE_URL from env
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

// POST /register — insert data into coupon table
app.post('/register', async (req, res) => {
  const { mobile_number, no_of_coupons } = req.body;
  if (!mobile_number || !no_of_coupons) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  try {
    const query = 'INSERT INTO coupon (mobile_number, no_of_coupons) VALUES ($1, $2)';
    await pool.query(query, [mobile_number, no_of_coupons]);
    res.json({ message: 'Registered successfully' });
  } catch (err) {
    console.error('DB error:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
