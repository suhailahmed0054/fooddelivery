import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import connectDb from './config/db';
import propertyRoutes from './routes/propertyRoutes';
import enquiryRoutes from './routes/enquiryRoutes';
import { errorHandler, notFoundHandler } from './middleware/errorHandlers';

dotenv.config({ path: '.env.local' });
dotenv.config();

if (process.env.NODE_ENV === 'production') {
  const missing = [
    !process.env.MONGODB_URI && 'MONGODB_URI',
    !process.env.ORIGIN && 'ORIGIN',
    !process.env.ADMIN_USERNAME && 'ADMIN_USERNAME',
    (!process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.length < 12) && 'ADMIN_PASSWORD (minimum 12 characters)',
  ].filter(Boolean);

  if (missing.length) throw new Error(`Missing or invalid production configuration: ${missing.join(', ')}`);
}

const app = express();
const port = Number(process.env.PORT || 4000);
const allowedOrigins = (process.env.ORIGIN || 'http://localhost:3000')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

if (process.env.TRUST_PROXY) {
  app.set('trust proxy', Number(process.env.TRUST_PROXY) || process.env.TRUST_PROXY);
}

app.disable('x-powered-by');
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  if (process.env.NODE_ENV === 'production') {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000');
  }
  next();
});
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error('Origin is not allowed by CORS.'));
    },
  })
);
app.use(express.json({ limit: '20kb' }));

app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'tiny'));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/properties', propertyRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

const startServer = async () => {
  try {
    await connectDb(process.env.MONGODB_URI ?? '');
    app.listen(port, () => {
      console.info(`Property API server is running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Failed to start server.', error);
    process.exit(1);
  }
};

void startServer();
