import express from 'express';
import CONSTANTS from './config/constants.js';
import emailRoutes from './routes/emailRoutes.js';

export const app = express();

app.use(express.json());

app.use('/health', (req, res) => {
  res.send('OK');
});

app.use('/api', emailRoutes);

app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.originalUrl,
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  res.status(status).json({
    success: false,
    message,
    ...(CONSTANTS.NODE_ENV === 'development' && {
      stack: err.stack,
    }),
  });
});