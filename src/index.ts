import { Hono } from 'hono';
import { logger } from './middlewares/logger.js';
import { cors } from './middlewares/cors.js';
import userRoutes from './routes/users.route.js';

const app = new Hono();

// Middlewares
app.use('*', cors);
app.use('*', logger);

// Health check endpoint
app.get('/', (c) => {
  return c.json({
    message: 'Hono + PostgreSQL API is running!',
    timestamp: new Date().toISOString(),
    status: 'healthy'
  });
});

app.get('/health', (c) => {
  return c.json({ 
    status: 'ok',
    timestamp: new Date().toISOString() 
  });
});

// Routes
app.route('/users', userRoutes);

// 404 handler
app.notFound((c) => {
  return c.json({ error: 'Not Found' }, 404);
});

// Global error handler
app.onError((err, c) => {
  console.error('Global error:', err);
  return c.json({ error: 'Internal Server Error' }, 500);
});

const port = parseInt(process.env.PORT || '3000');

console.log(`🚀 Server starting on port ${port}`);

export default {
  port,
  fetch: app.fetch,
};