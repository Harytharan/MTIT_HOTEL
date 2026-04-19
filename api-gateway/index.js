const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const { createProxyMiddleware } = require('http-proxy-middleware');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(morgan('dev'));

// ── Services config ───────────────────────────────────────────────
const services = [
  { name: 'Room Reservation',    path: '/rooms',          target: 'http://localhost:3001' },
  { name: 'Employee Management', path: '/employees',      target: 'http://localhost:3002' },
  { name: 'Restaurant',          path: '/restaurant',     target: 'http://localhost:3003' },
  { name: 'Event Management',    path: '/events',         target: 'http://localhost:3004' },
  { name: 'Inventory',           path: '/inventory',      target: 'http://localhost:3005' },
  { name: 'Transportation',      path: '/transportation', target: 'http://localhost:3006' },
];

// ── Root info ─────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    message: 'Hotel Management System — API Gateway',
    port: PORT,
    services: services.map(s => ({
      name: s.name,
      api:     `http://localhost:${PORT}${s.path}`,
      swagger: `http://localhost:${PORT}${s.path}/api-docs`,
    })),
  });
});

// ── Register one simple proxy per service ─────────────────────────
// pathRewrite strips the gateway prefix so:
//   /rooms/api-docs  →  /api-docs   on localhost:3001
//   /rooms           →  /rooms      on localhost:3001  (no strip needed)
services.forEach(s => {
  app.use(
    s.path,
    createProxyMiddleware({
      target: s.target,
      changeOrigin: true,
      ws: true,                        // support websocket if needed
      // When Express mounts at /rooms, it strips /rooms before the proxy sees it.
      // So /rooms/api-docs  arrives as  /api-docs  — no rewrite needed at all.
      // And /rooms          arrives as  /          — also fine.
      // Just pass through as-is.
      on: {
        error: (err, req, res) => {
          console.error(`[Gateway] Error → ${s.name}:`, err.message);
          if (!res.headersSent) {
            res.status(503).json({
              error: `${s.name} is unreachable`,
              detail: err.message,
            });
          }
        },
      },
    })
  );
});

// ── 404 ───────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found', path: req.originalUrl });
});

// ── Start ─────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅  API Gateway running → http://localhost:${PORT}`);
  services.forEach(s => {
    console.log(`    ${s.name.padEnd(22)}  swagger: http://localhost:${PORT}${s.path}/api-docs`);
  });
  console.log('');
});