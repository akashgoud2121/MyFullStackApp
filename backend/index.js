const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors()); 
app.use(express.json());

// --- DATABASE CONFIGURATION ---
// We removed the "ssl: { rejectUnauthorized: false }" line 
// so it works perfectly with your local Docker container.
// --- DATABASE CONFIGURATION ---
// We are breaking the URL apart to ensure SSL is 100% OFF for local Docker.
const pool = new Pool({
  user: 'postgres',
  host: '127.0.0.1',
  database: 'postgres',
  password: 'postgre123',
  port: 5434,
  ssl: false // This explicitly tells the driver NOT to use SSL
});
// -------------------------------
// -------------------------------

// Health Check
app.get('/', (req, res) => res.status(200).send('API is running!'));

// API to get current count
app.get('/api/count', async (req, res) => {
  try {
    const result = await pool.query('SELECT count FROM click_stats LIMIT 1');
    if (result.rows.length === 0) {
        return res.json({ count: 0 });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error("GET COUNT ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// API to increment count
app.post('/api/click', async (req, res) => {
  try {
    const result = await pool.query(
      'UPDATE click_stats SET count = count + 1, last_clicked = NOW() RETURNING count'
    );
    
    if (result.rows.length === 0) {
        return res.status(404).json({ error: "No data found. Run INSERT in pgAdmin." });
    }
    
    res.json(result.rows[0]);
  } catch (err) {
    console.error("UPDATE CLICK ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is live on port ${PORT}`);
});