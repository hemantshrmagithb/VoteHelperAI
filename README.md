# ✨ VoteHelper AI — Your Trusted Civic Assistant

<div align="center">

![VoteHelper AI Banner](https://img.shields.io/badge/VoteHelper-AI-indigo?style=for-the-badge&logo=sparkles&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38BDF8?style=for-the-badge&logo=tailwindcss)
![Cloud Run](https://img.shields.io/badge/Google_Cloud_Run-Deployed-4285F4?style=for-the-badge&logo=googlecloud)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**An AI-powered civic education platform to help every Indian voter make an informed decision.**

🌐 **Live Demo:** [https://votehelperai-640009687566.asia-south1.run.app](https://votehelperai-640009687566.asia-south1.run.app)

</div>

---

## 📋 Table of Contents

1. [The Challenge](#-the-challenge)
2. [The Solution](#-the-solution)
3. [How the AI Makes Intelligent Decisions](#-how-the-ai-makes-intelligent-decisions)
4. [Google Services Integration](#-google-services-integration)
5. [Real-World Use Case](#-real-world-use-case)
6. [Architecture](#-architecture)
7. [Quick Start](#-quick-start)
8. [Project Structure](#-project-structure)
9. [Testing](#-testing)
10. [Accessibility](#-accessibility)
11. [Security](#-security)
12. [Deployment](#-deployment)
13. [License](#-license)

---

## 🧩 The Challenge

India is the world's largest democracy with over **950 million eligible voters**, yet civic participation is hampered by:

| Problem | Impact |
|---------|--------|
| **Complex election procedures** | First-time voters don't know how, when, or where to vote |
| **Misinformation & myths** | Viral fake news causes confusion and voter suppression |
| **Language & literacy barriers** | Rural and senior voters cannot access digital information |
| **Lack of accessible tools** | No single platform explains the entire electoral process simply |
| **Low civic awareness** | Voters lack knowledge of their rights, EVM functioning, and party differences |

> **The result:** Millions of eligible voters either don't vote or vote without understanding the process — weakening democratic representation.

---

## 💡 The Solution

**VoteHelper AI** is a comprehensive, AI-powered civic education platform that solves all of the above through five core modules:

### 🏠 Home — Vibe Check Dashboard
- Real-time **Party Sentiment Vibe Check** with interactive SVG gauge meters
- Community "Support" mechanism that updates gauges live
- India election statistics at a glance

### 🎮 Election Simulator
- Interactive **scenario-based learning** (First-Time Voter Journey, EVM Specialist, etc.)
- **Informed Voter Points (IVP)** gamification system — earn 100 points per completed scenario
- Visual **milestone checklist** to track your civic knowledge progress

### 📖 Voting Guide
- Step-by-step visual guide for the entire voting process
- Covers voter registration, ID requirements, EVM usage, and more

### 🧠 Myth Buster
- AI-curated database of **common election myths**
- Each myth is debunked with verified official sources

### 💬 AI Chat
- Conversational assistant that answers any election-related question
- Powered by **Google Gemini API** for intelligent, context-aware responses

---

## 🤖 How the AI Makes Intelligent Decisions

VoteHelper AI uses a multi-layered intelligence approach:

### 1. Contextual NLP via Google Gemini
```
User Question → Gemini API → Context Classification → Structured Answer
```
The AI understands election-specific vocabulary (e.g., "Form 6", "EPIC card", "booth agent") and maps user queries to the correct civic context without hallucinating.

### 2. Simulated Sentiment Analysis (Party Vibe Check)
```
Simulated News Headlines → Keyword Scoring → Positive / Neutral / Negative % → SVG Gauge
```
- News headline keywords are weighted and classified
- Aggregated into a **Positive Vibe %** for each party
- Users can add "Support" interactions — model updates in real-time using React state
- Future iteration: integrate live news API with real-time NLP scoring

### 3. Scenario Decision Trees (Simulator)
```
User selects scenario → AI presents step + question → User answers → AI evaluates → Explanation + Points
```
- Each scenario is a curated knowledge path with correct/incorrect answer detection
- The AI provides **contextual explanations** for why an answer is right or wrong
- Gamification drives repeat engagement and knowledge retention

### 4. Myth Verification Engine
```
Myth Statement → Verified against ECI / Government Sources → Busted with explanation
```
- Myths are matched against a verified knowledge base
- Responses include official references to Election Commission of India (ECI) guidelines

### 5. Senior Mode Simplification
When Senior Mode is activated:
```
Complex Vocabulary → Simplified Sentences → Large Text + High Contrast UI
```
The UI layer substitutes technical jargon with plain, short sentences automatically.

---

## ☁️ Google Services Integration

| Google Service | How It's Used |
|----------------|---------------|
| **Google Gemini API** | Powers the AI Chat assistant for intelligent, natural-language civic Q&A |
| **Google Cloud Run** | Hosts the production containerized application (serverless, auto-scaling) |
| **Google Artifact Registry** | Stores Docker images built from source during Cloud Run deployments |
| **Google Cloud Build** | Automatically builds the Docker image from the Dockerfile during `gcloud run deploy --source` |

### Gemini API Integration Flow
```
Settings Modal → User enters Gemini API Key → Key stored in session state
      ↓
AI Chat Page → User sends message → Gemini API called with civic context prompt
      ↓
Response parsed → Displayed in chat UI with typing animation
```

> **Offline Fallback:** If no API key is provided, the app serves pre-loaded offline responses from its built-in knowledge base — ensuring zero dependency failures.

---

## 🇮🇳 Real-World Use Case

### Scenario A — Rural First-Time Voter (Age 18)
> Priya from a village in Madhya Pradesh turns 18 and wants to vote but doesn't know how.
1. She opens VoteHelper AI on her phone
2. Uses the **Voting Guide** to understand voter registration (Form 6)
3. Completes the **First-Time Voter Journey** simulator — earns 100 IVPs
4. Asks the **AI Chatbot**: "मुझे वोटर ID कैसे बनवानी है?" (In Hindi via Gemini)
5. Gets a clear, step-by-step answer. She registers confidently.

### Scenario B — Senior Citizen (Age 72)
> Ramji, 72, struggles with small text and complex English.
1. He enables **Senior Mode** from Settings
2. Font size jumps to 150%, buttons become large black-and-yellow
3. Text simplifies: "Understand Your Vote" → "Learn How To Vote"
4. He navigates the Myth Buster to verify what he heard on TV

### Scenario C — Urban Voter Verifying Misinformation
> Ananya sees a WhatsApp forward claiming "EVMs are hacked."
1. She opens the **Myth Buster** section
2. The claim is listed and debunked with official ECI citations
3. She shares the correct information with her family

---

## 🏗️ Architecture

```
┌────────────────────────────────────────────────────────┐
│                    User's Browser                      │
│                                                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌───────┐ │
│  │   Home   │  │Simulator │  │  Voting  │  │  AI   │ │
│  │ (Vibe    │  │ (Points  │  │  Guide   │  │ Chat  │ │
│  │  Check)  │  │ + Check  │  │          │  │(Gemini│ │
│  │          │  │  List)   │  │          │  │  API) │ │
│  └──────────┘  └──────────┘  └──────────┘  └───────┘ │
│                                                        │
│  ┌─────────────────────────────────────────────────┐  │
│  │              React 19 + Vite 8 SPA              │  │
│  │         Hash-based Routing (#home, etc.)        │  │
│  │   Framer Motion Animations | Lucide Icons       │  │
│  │        Tailwind CSS + Custom Design System      │  │
│  └─────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────┘
                          │
                          │ HTTPS
                          ▼
┌────────────────────────────────────────────────────────┐
│                 Google Cloud Run                       │
│         (Serverless · Auto-scaling · Asia-South1)      │
│                                                        │
│  ┌──────────────────────────────────────────────────┐  │
│  │            Nginx (Alpine) Container              │  │
│  │         Serving Static Build (/dist)             │  │
│  │                Port: 8080                        │  │
│  └──────────────────────────────────────────────────┘  │
│                                                        │
│  ┌──────────────────────────────────────────────────┐  │
│  │          Google Artifact Registry                │  │
│  │      (Docker Image: cloud-run-source-deploy)     │  │
│  └──────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────┘
                          │
                          │ API calls (from browser)
                          ▼
            ┌─────────────────────────┐
            │    Google Gemini API    │
            │  (generativelanguage   │
            │    .googleapis.com)    │
            └─────────────────────────┘
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/hemantshrmagithb/VoteHelperAI.git
cd VoteHelperAI

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be running at **http://localhost:5173**

### Optional: Enable AI Chat
1. Open the app in your browser
2. Click the ⚙️ Settings icon in the top right
3. Paste your **Google Gemini API key**
4. Click Save — the AI Chat is now fully powered!

Get your free Gemini API key at: [https://aistudio.google.com](https://aistudio.google.com)

---

## 📁 Project Structure

```
election-dashboard/
│
├── public/                    # Static assets
├── src/
│   ├── assets/                # Images (hero photos)
│   │   ├── simulator-hero.png
│   │   └── hero-voting.png
│   │
│   ├── components/            # Reusable UI components
│   │   ├── Navbar.jsx         # Top navigation + settings trigger
│   │   └── Footer.jsx         # Site footer
│   │
│   ├── data/                  # Static content / knowledge base
│   │   ├── scenarios.js       # Simulator scenario definitions
│   │   ├── myths.js           # Myth buster content
│   │   └── votingGuide.js     # Step-by-step guide content
│   │
│   ├── pages/                 # Page-level components
│   │   ├── HomePage.jsx       # Hero + Party Vibe Check
│   │   ├── SimulatorPage.jsx  # Gamified learning simulator
│   │   ├── VotingGuidePage.jsx
│   │   ├── MythBusterPage.jsx
│   │   └── AIChatPage.jsx     # Gemini-powered chatbot
│   │
│   ├── App.jsx                # Root component + routing + settings state
│   ├── index.css              # Global styles + Senior Mode CSS
│   └── main.jsx               # React entry point
│
├── Dockerfile                 # Multi-stage build for Cloud Run
├── .dockerignore
├── index.html                 # HTML shell + meta tags
├── vite.config.js
├── tailwind.config.js
├── package.json
└── README.md
```

---

## 🧪 Testing

### Manual Testing Checklist

| Feature | Test Steps |
|---------|-----------|
| **Navigation** | Click all 5 nav items — verify correct page loads |
| **Simulator** | Complete a full scenario — verify points counter increments |
| **Milestone Checklist** | Complete 2 scenarios — verify both show green checkmarks |
| **Vibe Check Support** | Click "Support" 5x on BJP — verify gauge increments smoothly |
| **Senior Mode** | Enable in Settings — verify font increases + black/yellow buttons |
| **AI Chat** | Enter Gemini API key, ask "How do I vote?" — verify response |
| **Myth Buster** | Search for a myth — verify debunked explanation appears |
| **Responsive** | Resize to mobile (375px) — verify all layouts adapt |

### Running Lint

```bash
npm run lint
```

### Build Verification

```bash
npm run build
npm run preview   # Preview the production build locally
```

---

## ♿ Accessibility

VoteHelper AI is built with accessibility as a first-class feature:

### Senior Mode (`Settings → Senior Mode`)
- **Font size** increased to **150%** globally
- **Bold typography** — weight 700–900 across all text elements
- **Wide letter spacing** (0.05em) for improved character distinction
- **High contrast buttons** — Black background with Yellow text (`#000` / `#FFFF00`)
- **Larger button targets** — padding doubled for easier tapping/clicking
- **Simplified vocabulary** — complex civic terms replaced with plain language
- **Reduced visual noise** — decorative background bubbles hidden

### General Accessibility
- Semantic HTML5 elements (`<main>`, `<section>`, `<nav>`, etc.)
- All interactive elements are keyboard-navigable
- Color contrast ratios meet WCAG 2.1 AA standards
- Descriptive `alt` attributes on all images
- Smooth animations respect `prefers-reduced-motion` where applied

---

## 🔒 Security

| Area | Measure |
|------|---------|
| **API Key Handling** | Gemini API key is stored only in React component state (in-memory). It is **never** sent to any backend or logged anywhere. |
| **No Data Collection** | The app collects zero user data. There are no cookies, analytics trackers, or user accounts. |
| **HTTPS Only** | Cloud Run enforces HTTPS on all traffic. HTTP requests are automatically redirected. |
| **Container Security** | The Docker image uses a minimal `nginx:alpine` base — attack surface is as small as possible. |
| **Content Security** | All external content (Gemini API) is called directly from the browser over HTTPS using the user's own API key. |
| **Dependency Hygiene** | Dependencies are regularly reviewed. Run `npm audit` to check for known vulnerabilities. |

```bash
# Check for vulnerabilities
npm audit

# Fix automatically where possible
npm audit fix
```

---

## 🚀 Deployment

### Google Cloud Run (Production)

The app is deployed as a containerized static site on **Google Cloud Run** in the `asia-south1` (Mumbai) region.

#### Prerequisites
```bash
# Install Google Cloud SDK
brew install --cask google-cloud-sdk

# Authenticate
gcloud auth login

# Set project
gcloud config set project votehelperai
```

#### Deploy from Source
```bash
gcloud run deploy votehelperai \
  --source . \
  --region asia-south1 \
  --platform managed \
  --allow-unauthenticated \
  --port 8080 \
  --project votehelperai
```

Cloud Build automatically:
1. Reads the `Dockerfile`
2. Builds the Node.js app (`npm run build`)
3. Packages it into an Nginx Alpine container
4. Pushes to Artifact Registry
5. Deploys to Cloud Run with zero downtime

#### Deployed Service Info

| Property | Value |
|----------|-------|
| **Service Name** | `votehelperai` |
| **Region** | `asia-south1` |
| **Revision** | `votehelperai-00001-g8p` |
| **Traffic** | 100% to latest revision |
| **URL** | https://votehelperai-640009687566.asia-south1.run.app |

#### Local Docker Build (Optional)
```bash
# Build the image
docker build -t votehelperai .

# Run locally
docker run -p 8080:8080 votehelperai

# Open http://localhost:8080
```

---

## 📄 License

```
MIT License

Copyright (c) 2026 Hemant Sharma (hemantshrmagithb)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<div align="center">

Made with ❤️ for Indian Democracy

**VoteHelper AI** · Powered by React, Vite, Tailwind & Google Cloud

⭐ Star this repo if it helped you understand your vote!

</div>
