/**
 * Cerletic Workspace - Backend Server Entry Point
 * 
 * @description Main entry point for the Express server
 * @author Cerletic Automation
 */

require('dotenv').config();

const app = require('./src/app');
const { env } = require('./src/config');

const PORT = env.port || 5000;

// Start server
const server = app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════════════╗
  ║   Cerletic Workspace API Server                   ║
  ╠═══════════════════════════════════════════════════╣
  ║   Environment: ${env.nodeEnv.padEnd(33)}║
  ║   Port: ${String(PORT).padEnd(40)}║
  ║   URL: http://localhost:${String(PORT).padEnd(23)}║
  ╚═══════════════════════════════════════════════════╝
  `);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received. Shutting down gracefully...');
  server.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });
});
