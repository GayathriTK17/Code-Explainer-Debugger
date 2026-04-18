# Code Explainer & Debugger

An AI-powered full-stack web application that instantly analyzes code and provides meaningful insights for developers.

## Features

- **Plain English Explanation** — Understand what any code does in simple terms
- **Bug Detection** — Identifies bugs with specific fixes
- **Code Improvements** — Suggests cleaner and better ways to write code
- **Language Detection** — Automatically identifies the programming language

## Tech Stack

**Frontend:** React.js, CSS3

**Backend:** Node.js, Express.js

**AI Integration:** Groq API (LLaMA 3.3 70B)

## Demo

Paste any code, click Analyze, and get instant AI-powered insights across all four categories.

## Getting Started

### Prerequisites

- Node.js installed
- Groq API key (free at console.groq.com)

### Installation

1. Clone the repository

```bash
   git clone https://github.com/GayathriTK17/Code-Explainer.git
   cd Code-Explainer
```

2. Setup Backend

```bash
   cd backend
   npm install
```

3. Add your Groq API key in `backend/index.js`

```javascript
   process.env.GROQ_API_KEY = "your_groq_api_key_here";
```

4. Start Backend

```bash
   node index.js
```

5. Setup Frontend

```bash
   cd ../frontend
   npm install
   npm run build
   serve -s build
```

6. Open your browser and go to http://localhost:3000
