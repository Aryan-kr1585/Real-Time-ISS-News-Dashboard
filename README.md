# ISS Live Tracker & AI News Dashboard

A production-ready React + Vite dashboard for tracking the International Space Station, reading current news, visualizing live metrics, and chatting with a dashboard-grounded AI assistant.

## Features

- Live ISS position refresh every 15 seconds.
- Latitude, longitude, Haversine speed, nearest location estimate, and tracked position count.
- Interactive Leaflet map with a custom ISS marker and the last 15 positions as a trajectory path.
- People currently in space with total count and names.
- Latest news dashboard with search, sort by date/source, refresh, error retry, and 15-minute localStorage cache.
- Article cards with title, source, author, date, image, description, and Read More link.
- Floating Hugging Face chatbot using `mistralai/Mistral-7B-Instruct-v0.2`.
- Chatbot only answers from current dashboard data and stores the last 30 messages.
- ISS speed line chart and clickable news category distribution chart.
- Responsive Tailwind CSS design with dark mode, saved theme preference, skeleton loaders, and toast notifications.
- Vercel-ready configuration.

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Leaflet and React Leaflet
- Recharts
- Hugging Face Inference API
- NewsAPI.org top headlines or Event Registry breaking events

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create your local environment file:

```bash
cp .env.example .env
```

3. Add your API keys to `.env`:

```bash
VITE_NEWS_API_KEY=your_news_api_key_or_event_registry_url
VITE_AI_TOKEN=your_hugging_face_token
```

4. Start the app:

```bash
npm run dev
```

The dev server will print a local URL, usually `http://localhost:5173`.

## Environment Variables

| Variable | Purpose |
| --- | --- |
| `VITE_NEWS_API_KEY` | A NewsAPI.org key, or a full Event Registry breaking-events URL that contains your real `apiKey` query value. |
| `VITE_AI_TOKEN` | Hugging Face access token used by the chatbot. |

Do not commit `.env`. It is already included in `.gitignore`. Vite exposes `VITE_` values to browser code, so use these keys only for a demo or protect them behind a serverless API in production.

## Deployment

### GitHub

1. Create a new GitHub repository.
2. Push this project to the repository.
3. Keep `.env` out of Git. Only commit `.env.example`.

### Vercel

1. Import the GitHub repository into Vercel.
2. Set the framework preset to Vite.
3. Add these environment variables in Vercel Project Settings:
   - `VITE_NEWS_API_KEY`
   - `VITE_AI_TOKEN`
4. Use the default build command:

```bash
npm run build
```

5. Use the default output directory:

```bash
dist
```

6. Deploy.

## Notes

- The app estimates nearest location from a curated list of global reference cities, which avoids calling a reverse-geocoding service every 15 seconds.
- News data is cached in localStorage for 15 minutes to reduce API usage.
- Some NewsAPI and Event Registry plans restrict browser-based production requests. If your provider blocks Vercel requests or CORS, create a small serverless proxy and keep the browser interface unchanged.
