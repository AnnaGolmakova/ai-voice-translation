# AI Voice Translation

A real-time voice translation application that captures spoken English sentences and translates them to Portuguese using WebSocket communication.

## 📋 Overview

This project demonstrates a full-stack implementation of real-time voice translation featuring:

- **Frontend**: React + TypeScript with Web Speech API for voice recognition
- **Backend**: Node.js with Socket.io for real-time WebSocket communication
- **State Management**: Zustand for efficient state handling
- **Real-time Communication**: Socket.io for bidirectional client-server communication

## Features

- Real-time voice recording using Web Speech API
- Live sentence capture and processing
- WebSocket-based communication between frontend and backend
- Mocking translation
- Clean, responsive UI with visual recording indicator
- Error handling and user feedback
- TypeScript for type safety across the stack

### Data Flow

1. User clicks "Record" button
2. Browser's Speech Recognition API starts listening
3. When user speaks, the API transcribes the speech to text
4. Frontend sends the text via WebSocket to backend with unique ID
5. Backend processes the request and returns mocked Portuguese translation
6. Frontend receives translation and updates UI in real-time

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- Bun package manager (recommended) or npm

### Installation & Running

From the root directory:

```bash
# Install all dependencies for both backend and frontend
bun run install:all

# Run both backend and frontend in development mode
bun run dev
```

This will start:
- Backend server on `http://localhost:3000`
- Frontend dev server on `http://localhost:5173`

#### Manual Setup

If you prefer to run in separate terminals:

**Terminal 1 - Backend:**
```bash
cd backend
bun install
bun run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
bun install
bun run dev
```

### Usage

1. Open your browser and navigate to `http://localhost:5173`
2. Click the "Record" button to start voice recognition
3. Speak clearly in English (e.g., "Hello", "Good morning", "Thank you")
4. The application will automatically detect when you stop speaking
5. Watch as your spoken text appears along with its Portuguese translation
6. Click "Stop" to end the recording session

## 🛠️ Technical Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Zustand** - Lightweight state management
- **Socket.io Client** - WebSocket client
- **Web Speech API** - Browser-native speech recognition

### Backend
- **Node.js** - Runtime environment
- **Hono** - Lightweight web framework
- **Socket.io** - WebSocket server
- **TypeScript** - Type safety
- **tsx** - TypeScript execution for development

## Key Technical Decisions

### 1. Web Speech API
- **Why**: Browser-native, no external dependencies, good accuracy
- **Trade-off**: Only works in Chrome/Safari, requires HTTPS in production
- **Alternative considered**: MediaRecorder + external STT service (more complex)

### 2. Socket.io over WebSockets
- **Why**: Automatic reconnection, fallback mechanisms, event-based API
- **Trade-off**: Slightly larger bundle size
- **Benefit**: Simplified real-time communication handling

### 3. Zustand for State Management
- **Why**: Minimal boilerplate, TypeScript-first, hooks-based
- **Trade-off**: Less ecosystem than Redux
- **Benefit**: Perfect for this scale of application (~100 lines vs ~500 with Redux)

### 4. Mock Translation Service
- **Why**: Demonstrates architecture without external API dependencies
- **Production approach**: Would integrate OpenAI API, Google Translate, or similar
- **Benefit**: No API keys needed, consistent testing, zero latency

### Current Limitations
- Web Speech API only works in Chromium-based browsers (Chrome, Edge, Opera)
- No persistent storage - translations clear on refresh
- Mock translation service with limited vocabulary
- Single language pair (English → Portuguese)


## 🙋 Assumptions & Trade-offs

### Assumptions Made
1. **Browser compatibility**: Users have Chrome/Safari with microphone access
2. **Network**: Stable internet connection for WebSocket communication
3. **Language**: Users speak clearly in English
4. **Scale**: Small number of concurrent users (no load balancing needed)

### Trade-offs
1. **Mock vs Real API**: Chose mock service for simplicity and demo purposes
2. **Continuous vs Single**: Implemented single-sentence mode for better UX (auto-stops)
3. **No persistence**: Skipped database to keep setup simple
4. **Limited error recovery**: Basic error handling, could be more robust
5. **Bundle size**: Included full Socket.io client (~50KB) for reliability
