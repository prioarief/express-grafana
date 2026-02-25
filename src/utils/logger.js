const { createLogger, format, transports } = require('winston');
const { combine, timestamp, json, colorize, printf } = format;
const fs = require('fs');
const path = require('path');

const logDir = path.join(process.cwd(), 'logs');
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

const consoleFormat = printf(({ level, message, timestamp, ...meta }) => {
  const metaStr = Object.keys(meta).length ? JSON.stringify(meta) : '';
  return `${timestamp} [${level.toUpperCase()}]: ${message} ${metaStr}`;
});

const logger = createLogger({
  level: process.env.LOG_LEVEL || 'info',
  defaultMeta: { service: process.env.APP_NAME || 'express-api' },
  transports: [
    new transports.Console({
      format: combine(
        colorize({ all: true }),
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        consoleFormat
      )
    }),
    new transports.File({
      filename: path.join(logDir, 'combined.log'),
      format: combine(timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), json())
    }),
    new transports.File({
      filename: path.join(logDir, 'error.log'),
      level: 'error',
      format: combine(timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), json())
    })
  ]
});

module.exports = logger;
