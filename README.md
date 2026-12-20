# Vroommandu

Vroommandu is a React-based car rental web application for browsing vehicles, viewing vehicle details, and creating rental bookings. It includes a Spring Boot service for AI-assisted vehicle analysis and car recommendations.

## Project structure

- `frontend/` — React 18, Vite, Tailwind CSS, React Router, Framer Motion, and Lucide icons.
- `backend/` — Java 17 and Spring Boot 3 REST service, with LangChain4j and Ollama integration.
- `database/cars.json` — local sample vehicle catalogue used by the frontend and recommendation service.

## Requirements

- Node.js 18 or newer and npm
- Java 17 or newer
- Maven 3.8 or newer
- Ollama only for AI image-analysis requests; install and pull a vision-capable model before using that feature.

## Run the frontend

From the repository root:

```bash
cd frontend
npm ci
npm run dev
```

The Vite development server prints its local URL in the terminal.

## Run the backend

From the repository root:

```bash
cd backend
mvn spring-boot:run
```

The Spring Boot service listens on port 8080 by default.

## Build and test

Frontend:

```bash
cd frontend
npm ci
npm run build
npm run lint
```

Backend:

```bash
cd backend
mvn clean test
```

## API endpoints

- `GET /api/recommendations` — returns up to four available cars from the JSON catalogue.
- `POST /api/ai/analyze` — sends an image reference and a user question to the configured Ollama model.

## Important limitations

- The current car catalogue is a JSON file, not a production database.
- Booking and payment screens currently contain client-side demonstration behavior. They do not create a verified server-side reservation or confirm a real payment.
- The current frontend authentication is a local demonstration and is not secure production authentication. Do not use it to protect real customer accounts or administrative operations.
- The vehicle analysis endpoint expects a valid image reference supported by the configured LangChain4j/Ollama model. A local Ollama service and a compatible vision model must be available for image analysis.

## Configuration and security

Do not commit API keys, passwords, private credentials, or production secrets. Put environment-specific configuration in environment variables or an untracked local configuration file.

---

*Vroommandu — Elevate Your Journey.*
