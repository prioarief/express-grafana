const { v4: uuidv4 } = require('uuid');
const logger = require('../utils/logger');

const requestLogger = (req, res, next) => {
  if (req.path === '/metrics') return next();

  const requestId = uuidv4();
  const start = Date.now();

  req.requestId = requestId;
  res.setHeader('X-Request-ID', requestId);

  logger.info('Incoming request', {
    requestId,
    method: req.method,
    url: req.originalUrl,
    ip: req.ip || req.connection.remoteAddress,
    userAgent: req.get('User-Agent') || 'unknown'
  });

  res.on('finish', () => {
    const duration = Date.now() - start;
    const level =
      res.statusCode >= 500 ? 'error' :
      res.statusCode >= 400 ? 'warn' : 'info';

    logger[level]('Request completed', {
      requestId,
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
      durationMs: duration
    });
  });

  res.on('error', (err) => {
    logger.error('Response error', {
      requestId,
      method: req.method,
      url: req.originalUrl,
      error: err.message
    });
  });

  next();
};

module.exports = requestLogger;
