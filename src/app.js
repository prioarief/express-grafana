require('dotenv').config();
const express = require('express');

const logger = require('./utils/logger');
const requestLogger = require('./middleware/logger');
const { metricsMiddleware, metricsHandler } = require('./middleware/metrics');
const usersRouter = require('./routes/users');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(requestLogger);
app.use(metricsMiddleware);

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: `${Math.floor(process.uptime())}s`,
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV || 'development'
  });
});

app.get('/metrics', metricsHandler);

app.use('/api/users', usersRouter);

app.use((req, res) => {
  logger.warn('Route not found', { method: req.method, url: req.originalUrl, requestId: req.requestId });
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found` });
});

app.use((err, req, res, next) => {
  logger.error('Unhandled server error', {
    requestId: req.requestId,
    method: req.method,
    url: req.originalUrl,
    error: err.message,
    stack: process.env.NODE_ENV !== 'production' ? err.stack : undefined
  });
  res.status(err.status || 500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' ? 'Internal Server Error' : err.message
  });
});

app.listen(PORT, () => {
  logger.info('🚀 Server started', { port: PORT, env: process.env.NODE_ENV || 'development', pid: process.pid });
});

process.on('SIGTERM', () => { logger.info('SIGTERM received. Shutting down gracefully...'); process.exit(0); });
process.on('SIGINT', () => { logger.info('SIGINT received. Shutting down gracefully...'); process.exit(0); });
process.on('uncaughtException', (err) => { logger.error('Uncaught Exception', { error: err.message, stack: err.stack }); process.exit(1); });
process.on('unhandledRejection', (reason) => { logger.error('Unhandled Rejection', { reason: String(reason) }); process.exit(1); });

module.exports = app;
