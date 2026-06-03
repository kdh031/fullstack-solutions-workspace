# Full-Stack Multi-Framework Workspace

A full-stack architectural sandbox built to demonstrate end-to-end connectivity between a Java Spring Boot API engine and independent React and Angular frontends. This playground establishes a secure, multi-framework environment for streaming JSON payloads across local network boundaries, serving as the foundational infrastructure for future algorithmic benchmarking and visualization modules.

---

## System Architecture & Tech Stack

This repository is organized as a decoupled, multi-module workspace. A single, centralized Java data engine serves structured data contracts over local network boundaries to independent frontend clients, allowing alternative framework architectures to run simultaneously.

| Module | Core Technology Stack | Default Local Address | Purpose |
| :--- | :--- | :--- | :--- |
| **`backend`** | Java 21, Spring Boot, Maven | `http://localhost:8080` | Delivers structured JSON network payloads & handles CORS governance. |
| **`angular-project`** | Angular 17+, TypeScript, RxJS | `http://localhost:4200` | Consumes API streams via reactive asynchronous HttpClient modules. |
| **`react-project`** | React, Vite, Tailwind CSS v4 | `http://localhost:5173` | Unpacks network promises into layouts styled with utility tokens. |

---

## Project Roadmap

### Core Infrastructure (Completed & Functional)
- [x] **Multi-Module Layout:** Fully decoupled directories for server and client architectures.
- [x] **Centralized REST Gateway:** Java Spring Boot controller delivering live, structured JSON network payloads.
- [x] **CORS Handshaking:** Configured global backend preflight security rules allowing simultaneous cross-framework origin access.
- [x] **Asynchronous Payload Unpacking:** Frontends actively process streaming asynchronous HTTP responses into component states.
- [x] **Utility Styling Pipeline:** Integrated Tailwind CSS v4's modern compiler engine for smooth layout elements.

### Upcoming Milestones (In Development)
- [ ] **Algorithmic Data Models:** Transition the placeholder JSON payloads into rich Data Structures and Algorithms (DSA) data shapes.
- [ ] **Trie Auto-Complete Input:** Build an active search bar that queries a backend tree structure in real time.
- [ ] **Big O Benchmarking Suite:** Implement a server-side execution timer (`System.nanoTime()`) to chart algorithm speed variations directly on the UI clients.

---

## Local Deployment Setup

To run the entire local environment sandbox on your machine, launch the modules in the following sequence:

### 1. Launch the Java Backend
Open a terminal window, navigate to the `backend` directory, and compile the Spring Boot application using Maven:
```bash
cd backend
mvn spring-boot:run 
```
The REST API engine will initialize and begin listening for incoming requests on port `8080`.

### 2. Launch the Angular Client
Open a separate terminal window, navigate to the `angular-project` directory, and run the application:
```bash
cd angular-project
npm install
ng serve
```
Open `http://localhost:4200` in your browser to view the running Angular workspace.

### 3. Launch the React Client
Open a separate terminal window, navigate to the `react-project` directory, and run the application:
```bash
cd react-project
npm install
npm run dev
```
Open `http://localhost:5173` in your browser to view the running React + Tailwind v4 workspace.

---

## Repository Directory Map
```text
my-fullstack-application/
├── backend/                  # Java Spring Boot source code & Maven compilation targets
├── angular-project/          # Angular application components, route views, and assets
├── react-project/            # React + Vite client workspace built with Tailwind v4
└── README.md                 # Master full-stack documentation blueprint
```