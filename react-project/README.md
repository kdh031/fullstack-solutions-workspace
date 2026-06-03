# Utility-First Client UI (`react-project`)

A lightweight, high-performance user interface client built using React, Vite, and styled with Tailwind CSS v4 tokens.

## Tech Stack & Core Tooling
* **Library:** React 18+ (Functional Components & Hooks)
* **Build Engine:** Vite (Native ESM-powered compilation)
* **Styling Engine:** Tailwind CSS v4 (Modern utility-first compiler)
* **Package Manager:** Node.js (LTS) & npm

## Architectural Overview

The React client operates as an independent frontend presentation layer. Its primary responsibilities are to manage the user interface layouts, communicate with the centralized Java backend over local network boundaries, and dynamically render data states.

### 1. Asynchronous Data Fetching & State Lifecycle
* **Network Boundary Communication:** The client uses standard browser `fetch()` APIs to request data contracts from the Spring Boot API engine running on port `8080`.
* **Dynamic State Management:** Incoming JSON payloads are unpacked and committed to local component state using the `useState` hook. Updating this state automatically triggers a UI re-render to display the fresh data to the user without reloading the page.

### 2. Styling Paradigm & Build Toolchain
* **Tailwind CSS v4:** Design layouts are styled directly inside the components using utility classes, removing the need for external, isolated CSS stylesheets.
* **Vite Compilation Engine:** Powered by Vite to ensure instant background compilation and lightning-fast Hot Module Replacement (HMR) during local development cycles.

## Useful Developer Commands
Run the following commands from within the `react-project` directory:

* **Install Client Dependencies:** `npm install`
* **Launch Vite Local Server:** `npm run dev` (Runs on `http://localhost:5173`)
* **Build App for Production:** `npm run build`
* **Locally Preview Production Build:** `npm run preview`
