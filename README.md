# Trinethra Supervisor Feedback Analyzer

This project is a local AI-powered web application designed to analyze supervisor feedback transcripts using Ollama (llama3.2). It produces structured behavioral analysis for psychology interns.

## Architecture Overview

This project was built to prioritize a clean, non-overengineered MVP architecture suitable for an internship assignment.

- **Frontend**: React + Vite + TailwindCSS. Uses standard functional components and built-in hooks (`useState`) to manage state. Axios handles API communication.
- **Backend**: Node.js + Express. Implements a lightweight Controller-Service architecture.
- **LLM Integration**: Direct HTTP calls to a local Ollama instance running the `llama3.2` model. This ensures 100% data privacy since transcripts never leave the local machine.

## Setup Instructions

### 1. Ollama Installation & Setup

You must have Ollama installed and the `llama3.2` model pulled locally.

1. Download and install Ollama from [ollama.com](https://ollama.com/).
2. Open your terminal and run the following command to download the required model:
   ```bash
   ollama pull llama3.2
   ```
3. Ensure the Ollama app is running in the background (it normally runs on `http://localhost:11434`).

### 2. Backend Setup

The backend serves as the bridge between the frontend and the local Ollama instance.

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the backend server:
   ```bash
   npm start
   ```
   *The backend will run on `http://localhost:5000`.*

### 3. Frontend Setup

The frontend provides a dashboard-like UI for inputting transcripts and viewing the analysis.

1. Open a *new* terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will typically be accessible at `http://localhost:5173`.*

## Design Decisions

- **Modularity over Abstraction**: The backend separates concerns (routes, controllers, services) without introducing complex abstractions like interfaces or heavy ORMs. This keeps the code beginner-friendly and readable.
- **Tailwind for Rapid UI**: Allowed for building a clean, professional dashboard very quickly without writing external CSS files.
- **Explicit "AI Suggestion" Disclaimer**: The UI explicitly labels the output as an "AI Suggested Analysis". This is a crucial product design decision to mitigate *automation bias*, ensuring supervisors don't blindly trust the output without human verification.
- **JSON Parsing Resilience**: Relying on an LLM to return strictly valid JSON can be fragile. I built a custom `jsonParser.js` utility that uses regex and brute-force substring extraction to rescue JSON data even if the LLM wraps it in markdown blocks or conversational filler.

## Challenges Solved

1. **Structured Output Reliability**: Prompt engineering was highly constrained to force JSON output. However, even with strict prompts, LLMs occasionally return ` ```json ` blocks. The custom extraction utility handles these edge cases gracefully.
2. **Showing Uncertainty**: By utilizing specific UI elements (informational banners and labeling), the product communicates that the LLM's evaluation is a tool for the supervisor, not the final absolute truth.

## Future Improvements

- **Streaming Responses**: Currently, the frontend waits for the entire LLM response before rendering. Implementing Server-Sent Events (SSE) and streaming the response from Ollama would vastly improve perceived performance.
- **Database Integration**: Adding SQLite or PostgreSQL to save past analyses for future review.
- **Advanced Context Retrieval (RAG)**: If the rubric scales significantly, implementing a vector database to fetch relevant rubric sections dynamically before prompting the LLM.
