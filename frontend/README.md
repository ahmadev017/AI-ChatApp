# RoboChat Console

RoboChat Console is a full-stack AI chat app built with React, Vite, Tailwind CSS, Node.js, Express, and the Groq API. It streams responses from `llama-3.1-8b-instant` using Server-Sent Events, so answers appear token by token instead of waiting for the full response.

The project is split into two independent apps:

```text
node-ai/
  backend/
  frontend/
```

## Features

- Streaming AI chat with Groq and SSE
- System prompt modes: Tutor, Code Reviewer, Career Coach
- Language toggle: English or Urdu
- Copy button for every message
- Export conversation to `.txt`
- Dark robotic UI with responsive layout and subtle animation
- Clean frontend structure with components, hooks, services, constants, and utilities
- Clean backend structure with routes, controllers, services, models, config, and SSE helpers

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, Lucide icons
- Backend: Node.js, Express, Groq SDK
- AI model: `llama-3.1-8b-instant`
- Streaming: POST request plus `ReadableStream` parsing of Server-Sent Events

## Setup

Install backend dependencies:

```bash
cd ../backend
npm.cmd install
copy .env.example .env
```

Add your Groq key to `backend/.env`:

```env
GROQ_API_KEY=your_real_groq_api_key_here
PORT=3001
```

Install frontend dependencies:

```bash
cd ../frontend
npm.cmd install
copy .env.example .env
```

Frontend `.env`:

```env
VITE_API_URL=http://localhost:3001
```

## Run Locally

Terminal 1:

```bash
cd backend
npm.cmd run dev
```

Terminal 2:

```bash
cd frontend
npm.cmd run dev
```

Open:

```text
http://localhost:5173
```

Backend health check:

```text
http://localhost:3001/health
```

## Build

From `frontend/`:

```bash
npm.cmd run build
```

## What I Learned

- How to connect a React frontend to an Express backend
- How to keep API keys safe on the backend
- How to stream AI responses with Server-Sent Events
- How to structure a backend using routes, controllers, services, models, and config
- How to structure a frontend using components, hooks, services, utilities, and constants
- How system prompts change assistant behavior for different product modes
- How to add user-facing polish like copy actions, export, language controls, and responsive UI

## Project Structure

```text
frontend/
  src/
    main.jsx
    App.jsx
    assets/
    components/
    constants/
    hooks/
    services/
    utils/
    styles.css
```
