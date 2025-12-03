require('dotenv').config();

const express = require('express');
const Redis = require('ioredis');
const { nanoid } = require('nanoid');

const app = express();
app.use(express.json());

// Redis configuration from environment variables
const redis = new Redis({
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT, 10) || 6379,
});

redis.on('connect', () => {
  console.log('Connected to Redis');
});

redis.on('error', (err) => {
  console.error('Redis connection error:', err.message);
});

// POST /shorten - Create a short URL
app.post('/shorten', async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  // Basic URL validation
  try {
    new URL(url);
  } catch {
    return res.status(400).json({ error: 'Invalid URL format' });
  }

  const id = nanoid(8);

  try {
    await redis.set(`url:${id}`, url);

    const shortUrl = `${req.protocol}://${req.get('host')}/${id}`;

    res.status(201).json({ id, shortUrl });
  } catch (err) {
    console.error('Error saving URL:', err.message);
    res.status(500).json({ error: 'Failed to save URL' });
  }
});

// GET /:id - Redirect to original URL
app.get('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const url = await redis.get(`url:${id}`);

    if (!url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    res.redirect(302, url);
  } catch (err) {
    console.error('Error retrieving URL:', err.message);
    res.status(500).json({ error: 'Failed to retrieve URL' });
  }
});

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'URL Shortener API' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});






