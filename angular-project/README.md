# Reactive Client UI (`angular-project`)

The enterprise-grade client interface for the multi-framework workspace, built utilizing Angular, TypeScript, and RxJS asynchronous reactive streams.

## Tech Stack & Core Tooling
* **Framework:** Angular 17+ (Standalone Component Architecture)
* **Language:** TypeScript
* **State & Async Management:** RxJS (Reactive Extensions for JavaScript)
* **Build Tool & Package Manager:** Node.js (LTS) & npm

## Architectural Overview

The Angular client operates as an independent frontend presentation layer. Its primary responsibilities are to manage the user interface layouts, communicate with the centralized Java backend over local network boundaries, and dynamically render data states.

### 1. Asynchronous Data Fetching & Stream Management
* **Network Boundary Communication:** The client uses Angular's built-in `HttpClient` module to handle communication with the Spring Boot API engine running on port `8080`.
* **Dynamic Stream Rendering:** Data requests are handled as asynchronous streams using RxJS observable patterns. When the JSON payload arrives from the backend, the framework updates the component template, dynamically refreshing the UI for the user without requiring a full page reload.

### 2. Component Architecture & Build Toolchain
* **Standalone Component Design:** The application is organized into modern, self-contained standalone components, packaging the TypeScript logic, HTML template, and view behavior into neat, isolated modules.
* **Angular CLI Optimization:** Built and compiled via the Angular CLI ecosystem, which manages local development live-reloading, asset pipelines, and production bundle optimization.

## Useful Developer Commands
Run the following commands from within the `angular-project` directory:

* **Install Client Dependencies:** `npm install`
* **Launch Local Live-Reload Server:** `ng serve` (Runs on `http://localhost:4200`)
* **Run Unit Tests via Karma:** `ng test`
* **Compile Production Build:** `ng build`
