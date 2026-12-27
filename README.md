# VoteHelper AI

**A clear, accessible, and interactive civic-learning platform for Indian voters.**

VoteHelper AI combines a step-by-step voting guide, scenario-based election simulator, searchable myth library, and conversational election assistant in one responsive React application.

[![Live Demo](https://img.shields.io/badge/Live-Demo-4F46E5?style=for-the-badge)](https://votehelperai-640009687566.asia-south1.run.app)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

> **Demo:** https://votehelperai-640009687566.asia-south1.run.app

---

## Features

### Personalized Voting Guide
- Generate a voting checklist from age, state or union territory, registration status, and voter experience.
- Review a simulated voter-registration status check.
- Get practical tips for preparing for election day.

### Election Simulator
- Learn through guided scenarios for first-time voters, EVM use, and election-day decisions.
- Answer step-by-step questions with immediate explanations.
- Earn 100 points for completing each unique scenario.
- Track completed journeys and milestones in the in-app sidebar.

### Myth Buster
- Search election claims and filter them by category.
- Explore myth, reality, and “Did You Know?” explanations.
- Read source labels and listen to facts with browser text-to-speech.

### Election AI Chat
- Ask about voter registration, eligibility, Voter ID documents, NOTA, EVM/VVPAT, polling stations, and more.
- Receive fast, deterministic answers from a built-in election knowledge base.
- Use quick-reply prompts or clear the conversation at any time.

### Civic Vibe Check
- View a visual, interactive sentiment demonstration for major parties.
- Adjust the demo by supporting a party and see the gauges update.
- All values are clearly identified as simulated data, not public-opinion polling.

### Senior and Accessibility Mode
- Increase text size and improve contrast.
- Simplify key interface language.
- Use larger controls and reduced visual decoration.
- Navigate with semantic page structure and keyboard-friendly controls.

---

## Screenshots

The app currently includes screens for the home dashboard, election simulator, voting guide, myth verification, and AI chat. Screenshots can be added here once finalized captures are available.

---

## Technology Stack

| Area | Technology |
|---|---|
| UI | React 19 |
| Build tooling | Vite 8 |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Routing | Hash-based client routing |
| Container | Docker + Nginx |
| Hosting | Google Cloud Run |

---

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm 10 or newer

### Local Development

```bash
git clone https://github.com/hemantshrmagithb/VoteHelperAI.git
cd VoteHelperAI
npm install
npm run dev
```

Open **http://localhost:5173**.

### Build for Production

```bash
npm run build
npm run preview
```

### Lint

```bash
npm run lint
```

---

## Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## Project Structure

```text
.
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   ├── chatResponses.js
│   │   ├── myths.js
│   │   ├── scenarios.js
│   │   └── votingGuide.js
│   ├── pages/
│   │   ├── AIChatPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── MythBusterPage.jsx
│   │   ├── SimulatorPage.jsx
│   │   └── VotingGuidePage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── Dockerfile
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## Application Flow

```text
Browser
  ├── Hash navigation
  ├── React state and in-memory settings
  ├── Static election knowledge data
  └── Browser text-to-speech

Vite build
  └── Static dist/ assets

Docker
  └── Nginx on port 8080

Google Cloud Run
  └── Public HTTPS deployment
```

No application backend or database is required for the current experience.

---

## AI and Gemini Configuration

The Settings panel contains an API-key field and an AI Integration status indicator. The chat experience in the current codebase uses the curated offline response engine in `src/data/chatResponses.js`; it does not send messages to Gemini.

This keeps the application usable without network-dependent AI calls or a configured secret. Before adding live Gemini responses, connect the key through a secure backend or server-side secret mechanism rather than exposing a production API key in browser code.

---

## Docker

Build and run the production container locally:

```bash
docker build -t votehelperai .
docker run --rm -p 8080:8080 votehelperai
```

Open **http://localhost:8080**.

The container uses a Node 20 builder stage and serves the generated static site with Nginx Alpine.

---

## Deployment

The public demo is hosted on Google Cloud Run in `asia-south1`.

Example deployment command:

```bash
gcloud run deploy votehelperai \
  --source . \
  --region asia-south1 \
  --platform managed \
  --allow-unauthenticated \
  --port 8080
```

Cloud Build creates the container from the Dockerfile, pushes the image, and deploys it to Cloud Run.

---

## Data and Demo Disclaimers

- Voter-status results are simulated and must not be used as an official electoral-roll lookup.
- The party “vibe” scores and Support interactions are demonstration data, not election polling or forecasting.
- Election rules and deadlines can change. Voters should verify registration, locations, and accepted documents against the Election Commission of India.

Official resources:

- [Election Commission of India](https://eci.gov.in/)
- [National Voters' Service Portal](https://voters.eci.gov.in/)
- [Voter Helpline](https://www.eci.gov.in/voter-helpline)

---

## Security and Privacy

- The app has no database, account system, analytics, or server-side personal-data collection.
- Existing state is held in the React application.
- API-key input is not persisted or transmitted by the current implementation.
- Production use of third-party APIs should keep credentials on a server-side service.
- Run `npm audit` regularly to review dependency vulnerabilities.

---

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make a focused change.
4. Run `npm run lint` and `npm run build`.
5. Open a pull request with a clear description and screenshots for visual changes.

Please keep civic content factual and cite official sources when adding or correcting election information.

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for the full text.
