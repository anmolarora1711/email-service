import CONSTANTS from '../config/constants.js';
import { increment } from '../utils/ratelimiter.js';

const ipStore = new Map();
const recipientStore = new Map();
const otpStore = new Map();

function rateLimiter(req, res, next) {
  const ip = req.ip || req.connection.remoteAddress || 'unknown';
  const { PER_IP, PER_RECIPIENT } = CONSTANTS.RATE_LIMIT;
  const now = Date.now();

  const ipCount = increment(ipStore, ip, PER_IP.WINDOW_MS);

  if (ipCount > PER_IP.MAX) {
    return res.status(429).json({
      errorCode: 'RATE_LIMIT_IP',
      message: 'Too many requests from this IP',
      retryAfterSeconds: Math.ceil(PER_IP.WINDOW_MS / 1000)
    });
  }

  const { to, category } = req.body || {};
  if (to) {
    const recKey = `rec:${to}`;
    const recCount = increment(recipientStore, recKey, PER_RECIPIENT.WINDOW_MS);

    if (recCount > PER_RECIPIENT.MAX_TOTAL) {
      return res.status(429).json({
        errorCode: 'RATE_LIMIT_RECIPIENT',
        message: 'Too many emails to this recipient',
        retryAfterSeconds: Math.ceil(PER_RECIPIENT.WINDOW_MS / 1000),
      })
    }

    if (category === 'OTP') {
      const otpKey = `otp:${to}`;
      const otpCount = increment(otpStore, otpKey, PER_RECIPIENT.WINDOW_MS);

      if (otpCount > PER_RECIPIENT.MAX_OTP) {
        return res.status(429).json({
          errorCode: 'RATE_LIMIT_OTP',
          message: 'Too many OTP emails to this recipient',
          retryAfterSeconds: Math.ceil(PER_RECIPIENT.WINDOW_MS / 1000),
        });
      }
    }
  }
  next();
}

export {
  rateLimiter,
}