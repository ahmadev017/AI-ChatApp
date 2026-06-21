# Node AI Backend

Express backend for the Groq streaming chat app.

## Setup

```bash
npm.cmd install
copy .env.example .env
npm.cmd run dev
```

Add your Groq key to `.env`:

```env
GROQ_API_KEY=your_real_groq_api_key_here
PORT=3001
```

## Endpoints

- `GET /health`
- `POST /chat`

The chat endpoint accepts:

```json
{
  "message": "Explain closures",
  "history": [],
  "mode": "tutor",
  "language": "en"
}
```

Supported modes are `tutor`, `code_reviewer`, and `career_coach`. Supported languages are `en` and `ur`.

The chat endpoint streams Server-Sent Events and keeps the Groq API key on the backend.
