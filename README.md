# TRY HACKME CTF RAHATLASDIRMA Splash App

> README.md - Describes how to run and develop the Electron splash screen.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer (comes with npm)

## Setup

```bash
npm install
```

## Run

```bash
npm start
```

This launches a non-resizable Electron window that centers a splash card with the title **"TRY HACKME CTF RAHATLASDIRMA"**, a circular logo placeholder, and the footer text **"düzəldicisi MAshallah"**.

## Project Structure

- `main.js` – Electron main process that configures the secure window.
- `preload.js` – Safe bridge exposing minimal helpers to the renderer.
- `src/index.html` – Splash screen markup rendered in the window.
- `src/styles.css` – Styles for the centered layout and animations.
- `src/renderer.js` – Renderer-side script to trigger UI animations.

## Notes

- Node integration is disabled and context isolation is enabled for security.
- The codebase is intentionally minimal so you can extend it for your own needs.
