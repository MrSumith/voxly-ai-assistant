# Voxly AI Voice Assistant

A voice-first AI chatbot powered by Anthropic Claude and Groq.

## Technology Stack

- Frontend: React, TypeScript, Tailwind CSS
- Backend: Python, FastAPI
- LLM: Anthropic Claude
- STT: Groq
- TTS: Groq
- Database: SQLite
- Containerization: Docker

## Project Structure

- backend/: FastAPI application
- frontend/: React application
- docs/: Architecture and technical documentation
- infrastructure/: Infrastructure configuration

## Local Development

### Backend

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
python -m uvicorn app.main:app --reload --port 8000