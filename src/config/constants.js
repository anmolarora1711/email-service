import dotenv from 'dotenv';
dotenv.config();

const CONSTANTS = {
  ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 3000,
  SMTP: {
    HOST: process.env.SMTP_HOST || 'smtp.ethereal.email',
    PORT: parseInt(process.env.SMTP_PORT, 10) || 587,
    SECURE: process.env.SMTP_SECURE === 'true', // true for 465, false for others
    USER: process.env.SMTP_USER || '',
    PASS: process.env.SMTP_PASS || ''
  },
  EMAIL: {
    FROM: process.env.FROM_EMAIL || 'no-reply@example.com',
    REPLY_TO: process.env.REPLY_TO_EMAIL || undefined,
  },
  RATE_LIMIT: {
    PER_IP: {
      WINDOW_MS: process.env.PER_IP_WINDOW_MS,
      MAX: process.env.PER_IP_MAX,
    },
    PER_RECIPIENT: {
      WINDOW_MS: process.env.PER_RECIPIENT_WINDOW_MS,
      MAX_OTP: process.env.PER_RECIPIENT_MAX_OTP,
      MAX_TOTAL: process.env.PER_RECIPIENT_MAX_TOTAL,
    }
  }
}
export default CONSTANTS;