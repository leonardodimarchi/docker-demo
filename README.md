# Docker Demo API

Super simple Node.js API for showcasing Docker.

## Run locally

```bash
npm install
npm start
```

Then open http://localhost:3000/ or http://localhost:3000/health.

## Build and run with Docker

```bash
docker build -t docker-demo-api .
docker run -p 3000:3000 docker-demo-api
```

Open http://localhost:3000/.
