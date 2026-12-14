import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// MySQL Connection Pool Configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'suara_siswa_db',
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

const pool = mysql.createPool(dbConfig);

// Test Database Connection on Startup
pool.getConnection()
  .then(conn => {
    console.log('[MySQL] Connected to database successfully.');
    conn.release();
  })
  .catch(err => {
    console.warn('[MySQL] Warning: Could not connect to database on startup. Make sure DB credentials are configured in .env', err.message);
  });

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Get School Info
app.get('/api/school', async (req, res) => {
  try {
    const [rows]: any = await pool.query('SELECT * FROM school_info LIMIT 1');
    if (rows.length > 0) {
      res.json({
        name: rows[0].school_name,
        address: rows[0].address,
        logoUrl: rows[0].logo_url
      });
    } else {
      res.json({
        name: 'SMA Negeri 1 Teladan',
        address: 'Jl. Pendidikan Raya No. 45',
        logoUrl: '/assets/aistudio/image_4890f6e1.png'
      });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Update School Info
app.put('/api/school', async (req, res) => {
  try {
    const { name, address, logoUrl } = req.body;
    await pool.query(
      'UPDATE school_info SET school_name = ?, address = ?, logo_url = ? WHERE id = 1',
      [name, address, logoUrl]
    );
    res.json({ success: true, message: 'School info updated' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Serve frontend static files in production
const distDir = path.resolve(__dirname, 'dist');
app.use(express.static(distDir));

// In development, integrate Vite middlewares
if (process.env.NODE_ENV !== 'production') {
  try {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } catch (e) {
    console.log('Vite middleware not loaded', e);
  }
} else {
  app.get('*', (req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`[Server] Running on port ${PORT}`);
});
