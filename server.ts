import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '10mb' }));

// MySQL Connection Pool Configuration (Hostinger hPanel / MySQL)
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

// Test Database Connection on Startup (non-fatal if DB is not yet configured)
pool.getConnection()
  .then(conn => {
    console.log('[MySQL] Connected to database successfully.');
    conn.release();
  })
  .catch(err => {
    console.warn('[MySQL] Warning: Could not connect to database on startup. Make sure DB credentials are configured in .env', err.message);
  });

// API Routes
app.get('/api/health', async (_req, res) => {
  let dbStatus: 'connected' | 'disconnected' = 'disconnected';
  try {
    await pool.query('SELECT 1');
    dbStatus = 'connected';
  } catch {
    dbStatus = 'disconnected';
  }
  res.json({
    status: 'ok',
    database: dbStatus,
    environment: process.env.NODE_ENV || 'production',
    timestamp: new Date().toISOString()
  });
});

// Get School Info
app.get('/api/school', async (_req, res) => {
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
        address: 'Jl. Pendidikan Raya No. 45, Kota Pelajar',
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
      `INSERT INTO school_info (id, school_name, address, logo_url)
       VALUES (1, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         school_name = VALUES(school_name),
         address = VALUES(address),
         logo_url = VALUES(logo_url)`,
      [name, address, logoUrl]
    );
    res.json({ success: true, message: 'School info updated' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Frontend Serving: Vite Dev Middleware vs Production Static Build (dist/)
const distDir = path.resolve(__dirname, 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');
const isProduction = process.env.NODE_ENV === 'production';

let viteLoaded = false;
if (!isProduction && fs.existsSync(path.resolve(__dirname, 'src'))) {
  try {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
    viteLoaded = true;
  } catch {
    viteLoaded = false;
  }
}

if (isProduction || !viteLoaded) {
  app.use(
    express.static(distDir, {
      setHeaders: (res, filePath) => {
        if (
          filePath.endsWith('sw.js') ||
          filePath.endsWith('registerSW.js') ||
          filePath.endsWith('manifest.webmanifest')
        ) {
          res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        }
      }
    })
  );

  app.get('*', (req, res) => {
    if (req.path.startsWith('/api/')) {
      return res.status(404).json({ error: 'API endpoint not found' });
    }
    if (!fs.existsSync(indexHtmlPath)) {
      return res.status(503).send('Aplikasi belum dibuild. Jalankan npm run build terlebih dahulu.');
    }
    return res.sendFile(indexHtmlPath);
  });
}

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`[Server] Running on port ${PORT}`);
});
