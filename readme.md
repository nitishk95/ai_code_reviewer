# AI Code Reviewer

AI Code Reviewer is a web application that leverages **Google's Gemini AI** to provide automated code reviews.  
Users can write or paste code into the editor, submit it, and receive actionable feedback and suggestions for improvement — focusing on **code quality, readability, efficiency, and best practices**.

---

## ✨ Features

- 📝 Live code editor with syntax highlighting  
- 🤖 AI-powered code review and feedback  
- 📄 Markdown rendering for review output  
- ⚡ Built with **React (frontend)** and **Express (backend)**  
- 🔒 Secure API key management with environment variables  

---

## 📂 Project Structure

ai-code-reviewer/
├── backend/
│ ├── .env
│ ├── package.json
│ ├── server.js
│ └── src/
│ ├── app.js
│ ├── controller/
│ │ └── ai.controller.js
│ ├── routes/
│ │ └── ai.routes.js
│ └── services/
│ └── ai.service.js
│
└── frontend/
├── package.json
├── vite.config.js
├── public/
└── src/
├── App.jsx
├── App.css
├── main.jsx
└── index.css




---

## 🚀 Getting Started

### ✅ Prerequisites
- Node.js (v18+ recommended)  
- npm

---

### 🔧 Setup

#### 1. Clone the repository
```sh
git clone https://github.com/yourusername/ai-code-reviewer.git
cd ai-code-reviewer




cd backend
npm install
cd ../frontend
npm install


Create a .env file inside the backend/ folder:

GEMINI_API_KEY=your_google_gemini_api_key


cd backend
node server.js


cd frontend
npm run dev



🛠️ Technologies Used

React + Vite

Express

@google/genai (Gemini AI SDK)

PrismJS (syntax highlighting)

react-markdown



