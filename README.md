<div align="center">

# 🚀 InsightAI

### Autonomous Multi-Agent Research & Fact Verification System

*An AI-powered research assistant that orchestrates multiple intelligent agents to perform structured research, synthesize findings, and generate evidence-based reports.*

<p>

![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![LangGraph](https://img.shields.io/badge/LangGraph-Agentic_AI-blueviolet?style=for-the-badge)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

</p>

🚧 **Hackathon MVP — First Round Demo**

---

### 🌐 Live Demo

| | URL |
|---|---|
| **Frontend** | [insight-ai-eta-olive.vercel.app](https://insight-ai-eta-olive.vercel.app) |
| **Backend API** | [insightai-ov9n.onrender.com](https://insightai-ov9n.onrender.com) |
| **Swagger Docs** | [insightai-ov9n.onrender.com/docs](https://insightai-ov9n.onrender.com/docs) |

</div>

---

# 📖 Overview

InsightAI is an **Autonomous Multi-Agent Research & Fact Verification System** that leverages **LangGraph-based AI agents** to automate complex research workflows.

Instead of generating a single LLM response, InsightAI coordinates specialized AI agents that collaboratively:

- 📚 Research a topic
- 🧠 Organize information
- ✍️ Generate structured reports
- 📄 Produce evidence-based summaries

The goal is to demonstrate how Agentic AI can improve research quality while providing a modern and intuitive user experience.

---

# ✨ Features

## Current MVP

- 🔍 AI-powered research assistant
- 🤖 Multi-Agent workflow using LangGraph
- ⚡ FastAPI REST backend
- 🌐 Modern React frontend
- 📊 Structured research reports
- 📱 Responsive UI
- 🌙 Dark mode interface
- 📄 Markdown rendering
- ⚡ Real-time loading workflow
- 🔌 REST API architecture

---

## Planned Features

- 📄 PDF Research
- 🧠 Knowledge Graph
- 🔎 Claim Verification
- ⚖️ Multi-Agent Debate Engine
- 📈 Confidence Scoring
- 📚 Research Memory
- 🎤 Voice Research
- 📊 Research Analytics
- 🔗 Citation Verification
- 🌍 Academic Search Integration

---

# 🏗 System Architecture

```text
                    User
                      │
                      ▼
            React Frontend (Vite)
                      │
          REST API (Axios)
                      │
                      ▼
               FastAPI Backend
                      │
          ┌───────────┴────────────┐
          │                        │
          ▼                        ▼
    LangGraph Engine          API Services
          │
          ▼
    Multi-Agent Workflow
          │
 ┌────────┼─────────┐
 │        │         │
 ▼        ▼         ▼
Planner Research Writer
          │
          ▼
     Final Report
          │
          ▼
      React Frontend
```

---

# ⚙️ Tech Stack

## Frontend

- React
- TypeScript
- Vite
- TailwindCSS
- Framer Motion
- Axios
- React Router

---

## Backend

- Python
- FastAPI
- LangGraph
- LangChain
- Pydantic
- Uvicorn

---

## AI

- LangGraph
- LLM Integration
- Prompt Engineering
- Agent Orchestration

---

## Deployment

| Layer | Platform | URL |
|---|---|---|
| Frontend | Vercel | https://insight-ai-eta-olive.vercel.app |
| Backend | Render | https://insightai-ov9n.onrender.com |

---

# 📂 Project Structure

```text
InsightAI
│
├── backend
│   └── app
│       ├── core
│       │   ├── agents.py
│       │   ├── graph.py
│       │   └── prompts.py
│       ├── routers
│       ├── services
│       ├── schemas
│       └── main.py
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── contexts
│   │   ├── layouts
│   │   ├── services
│   │   └── App.tsx
│   │
│   ├── public
│   └── package.json
│
├── tests
├── .env.example
└── README.md
```

---

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/yourusername/InsightAI.git

cd InsightAI
```

---

# 🖥 Backend Setup

Create virtual environment

```bash
python -m venv venv
```

Activate

Windows

```bash
venv\Scripts\activate
```

Linux / Mac

```bash
source venv/bin/activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run server

```bash
uvicorn app.main:app --reload
```

Backend runs on

```
http://localhost:8000
```

Swagger

```
http://localhost:8000/docs
```

---

# 💻 Frontend Setup

Install packages

```bash
npm install
```

Create

```
.env
```

Add

```
VITE_API_URL=http://localhost:8000
```

Run

```bash
npm run dev
```

Frontend

```
http://localhost:5173
```

---

# 🔌 API Endpoints

## Health Check

```http
GET /
```

Returns

```json
{
  "project":"InsightAI",
  "status":"running"
}
```

---

```http
GET /health
```

---

## Research

```http
POST /research
```

Request

```json
{
  "query":"Explain Agentic AI."
}
```

Example Response

```json
{
  "report":"...",
  "sources":[]
}
```

---

# 🖼 Application Flow

```text
Landing Page

↓

Start Research

↓

Enter Query

↓

FastAPI Backend

↓

LangGraph Agents

↓

Research Report

↓

Display Result
```

---

# 🎯 Design Goals

- Clean UI
- Fast Research
- Modular Architecture
- Explainable AI
- Responsive Design
- Scalable Backend
- Professional User Experience

---

# 📸 Screenshots

Replace these placeholders with project screenshots.

```
/screenshots

landing-page.png

research-page.png

loading-screen.png

generated-report.png
```

---

# 🛣 Roadmap

## Phase 1

- ✅ FastAPI Backend
- ✅ React Frontend
- ✅ Multi-Agent Workflow
- ✅ Research Reports
- ✅ Deployment

---

## Phase 2

- PDF Upload
- Research Memory
- Citation Engine
- Verification Layer

---

## Phase 3

- Debate Engine
- Knowledge Graph
- Academic Search
- Team Collaboration

---

# 🤝 Contributing

Contributions are welcome.

To contribute:

```bash
Fork repository

Create branch

Commit changes

Open Pull Request
```

---

# 📄 License

This project is released under the MIT License.

---

# 👨‍💻 Authors

Developed for an AI Hackathon MVP.

**Team InsightAI**

---

# ⭐ Why InsightAI?

Unlike traditional AI chatbots, InsightAI demonstrates how **multiple AI agents can collaborate** to perform structured research rather than generating a single response.

The project is designed as a modular foundation for future research automation systems, with FastAPI, LangGraph, and React providing a scalable architecture for continued development.

---

<div align="center">

### ⭐ If you like this project, consider giving it a star!

Made with ❤️ using **React**, **FastAPI**, and **LangGraph**

</div>