# Tick Tock Clock

A minimal stopwatch and countdown timer built with React and Vite.

The app includes two modes:

- `Stopwatch` for tracking elapsed time
- `Timer` for setting a custom countdown

It uses a soft vintage-inspired UI with a clean, centered layout and a stable container size when switching between modes.

## Features

- Stopwatch with `Start`, `Pause`, and `Reset`
- Timer with `Hours`, `Min`, and `Sec` inputs
- Countdown controls with `Set`, `Start`, `Pause`, `Reset`, and `Clear`
- Shared container layout that does not jump in size between modes
- Responsive styling for desktop, tablet, and mobile

## Tech Stack

- `React 18`
- `Vite 5`
- Plain `CSS`

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the local URL shown by Vite, usually:

```bash
http://localhost:5173
```

## Available Scripts

- `npm run dev` starts the local development server
- `npm run build` creates a production build
- `npm run preview` previews the production build locally

## Project Structure

```text
src/
  App.jsx
  main.jsx
  styles.css
  components/
    Stopwatch.jsx
    Timer.jsx
```

## Main Files

- `src/App.jsx`
  Handles mode switching between stopwatch and timer.

- `src/components/Stopwatch.jsx`
  Contains stopwatch logic and controls.

- `src/components/Timer.jsx`
  Contains countdown timer logic, inputs, progress bar, and controls.

- `src/styles.css`
  Defines the full visual design, layout, responsive behavior, and theme colors.

## UI Notes

- Wide centered container for better balance on larger screens
- Minimal visual hierarchy with soft panels and muted accent colors
- Fixed content area on larger screens to avoid layout shift while switching modes

## Build Status

The project builds successfully with:

```bash
npm run build
```
