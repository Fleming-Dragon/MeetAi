# Meet-AI — Smart Video Conferencing & Meeting Intelligence Platform

An interactive frontend prototype for **Meet-AI**, an AI-powered video conferencing and meeting intelligence platform built with React, Vite, Tailwind CSS, and Lucide icons.

> **Note:** This prototype runs completely client-side using realistic simulated data in `src/mock/meetingData.js`—no backend server or database setup is required.

---

## Prerequisites

- **Node.js** `v18+` (recommended: `v22.23.2` or `v20+`)
- **npm** `v9+`

If you use a Node version manager (`fnm` or `nvm`), switch to Node 22 before installing or running:

```bash
# Using fnm
fnm use 22

# Or using nvm
nvm use 22
```

---

## Getting Started

1. **Clone the repository** (or navigate into the project folder):
   ```bash
   git clone <your-repo-url>
   cd <project-folder>
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in your browser:**
   Visit **[http://localhost:3000/](http://localhost:3000/)** (port `3000` is configured in `vite.config.js`).

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server on port `3000` |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Serves the production build locally for preview |

---

## Key Features & Walkthrough

- **Hub & Smart Search (`DashboardView`):**
  - Launch an instant call, join using a room code (`JoinModal`), or schedule a meeting (`ScheduleModal`).
  - Use the **Semantic Smart Search Bar** (e.g., `"budget decisions"`, `"action items from Q4 sync"`, `"OffscreenCanvas latency"`) to view AI-synthesized answers and matching timestamped snippets.
- **Live Conference Room (`LiveRoomView`):**
  - 6-participant WebRTC-style video grid with active-speaker highlights, connection quality badges, and biometric face-recognition attendance badges.
  - Bottom controls for mic, camera, screen sharing, emoji reactions, **AI Noise Suppression** toggle with waveform visualizer, and **Real-Time Translation** selector (*English, Hindi, German, Spanish, Japanese, French*).
  - Collapsible **AI Co-Pilot** sidebar with *Live Transcript*, *AI Insights* (Key Points & interactive Action Items), and *Biometric Attendance Tracker* (with **Export CSV**).
- **Executive Reports & AI (`PostMeetingView`):**
  - Post-meeting summary, extracted key decisions, filterable action items matrix, speaking distribution & biometric audit logs, searchable transcript with clickable timestamps, and an interactive **Ask AI About This Meeting** chat.

---

## Tech Stack

- **Frontend:** React 18, Vite 5
- **Styling:** Tailwind CSS 3, `clsx`, `tailwind-merge`
- **Icons:** `lucide-react`

---

## Project Structure

```text
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── Navbar.jsx
    │   ├── DashboardView.jsx
    │   ├── LiveRoomView.jsx
    │   ├── PostMeetingView.jsx
    │   ├── JoinModal.jsx
    │   ├── ScheduleModal.jsx
    │   └── Toast.jsx
    └── mock/
        └── meetingData.js
```
