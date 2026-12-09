# PeopleSpace — Animated Employee Showcase

A responsive one-page React app that fetches 12 sample employee profiles from the Random User API and presents them in an animated card.

## Run locally

1. Install Node.js (LTS).
2. Extract this project and open its folder in VS Code.
3. Open a terminal in this folder and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Features

- Fetches 12 sample profiles from `https://randomuser.me/`
- Animated profile transitions with Framer Motion
- Previous / Next navigation with wrap-around
- Auto-play every five seconds, with Pause / Auto play control
- Loading and error states, including retry
- Responsive layout

## Customize

- Change `results=12` in `src/App.jsx` to request a different number of profiles.
- Change the interval in `window.setInterval(nextEmployee, 5000)` to adjust auto-play speed (milliseconds).
- Random User API provides sample people, not a real employee database. Replace `API_URL` with your own backend endpoint for real employee records.
