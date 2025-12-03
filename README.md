# Simple URL Shortener API

A simple URL shortener API built with Express.js and Redis.

## Features

- **POST /shorten** - Create a shortened URL
- **GET /:id** - Redirect to the original URL

## Prerequisites

- Node.js 20+
- Redis server

## Installation

```bash
npm install
```

## Configuration

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

| Variable | Default | Description |
|----------|---------|-------------|
| `REDIS_HOST` | `localhost` | Redis server hostname |
| `REDIS_PORT` | `6379` | Redis server port |
| `PORT` | `3000` | API server port |

## Running Locally

```bash
# Start Redis (if not running)
redis-server

# Start the API
npm start

# Or with hot-reload during development
npm run dev
```

## API Usage

### Shorten a URL

```bash
curl -X POST http://localhost:3000/shorten \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com/very/long/url"}'
```

Response:

```json
{
  "id": "abc12345",
  "shortUrl": "http://localhost:3000/abc12345"
}
```

### Access a Shortened URL

```bash
curl -L http://localhost:3000/abc12345
```

This will redirect to the original URL.

## Docker

### Build the image

```bash
docker build -t url-shortener .
```

### Run with Docker

```bash
docker run -p 3000:3000 \
  -e REDIS_HOST=host.docker.internal \
  -e REDIS_PORT=6379 \
  url-shortener
```

### Run with Docker Compose

Create a `docker-compose.yml`:

```yaml
version: '3.8'
services:
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      - REDIS_HOST=redis
      - REDIS_PORT=6379
    depends_on:
      - redis

  redis:
    image: redis:alpine
    ports:
      - "6379:6379"
```

Then run:

```bash
docker-compose up
```






