# Backend API Engine (`backend`)

The core RESTful API engine for the multi-framework workspace, built using Java 21 and Spring Boot. This module handles business logic orchestration, algorithmic calculations, and cross-origin security rules.

## Tech Stack & Core Tooling
* **Runtime:** Java 21
* **Build Tool:** Maven
* **Core Libraries:** Spring Web, Spring Boot DevTools

## Architectural Overview

The backend engine is designed as a centralized RESTful API service using a Layered Architecture pattern. Its job is to process business logic, handle algorithmic data transformations, and serve secure data contracts to incoming clients.

### 1. Request Lifecycle & Layered Flow
* **Controller Layer (REST Endpoints):** Acts as the entry point for network traffic. It exposes endpoints (like `/api/data`), manages HTTP requests, and enforces global CORS security rules to allow cross-origin requests from the frontend clients.
* **Service Layer (Business Logic):** *[Ready for Future Implementation]* This layer will contain the custom Java data structures and algorithmic manipulation logic (e.g., Tree search traversals or Big O execution timers), keeping computations completely isolated from the web endpoints.

### 2. Payload Serialization & Governance
* **Structured Data Contracts:** Rather than serving raw HTML or text, the backend translates Java objects into standardized, lightweight JSON string payloads. This creates a clean, framework-agnostic data contract that both React and Angular can read seamlessly.

## API Data Contracts

### 1. Get Base Workspace Message
* **Endpoint:** `GET /api/data`
* **Headers:** `Accept: application/json`
* **Response Code:** `200 OK`
* **Payload Shape:**
```json
{
  "message": "Hello from the Java Spring Boot Backend Engine!"
}
```

## Useful Developer Commands
Run the following commands from within the `backend` directory:

* **Start Local Server:** `mvn spring-boot:run`
* **Execute Unit Tests:** `mvn test`
* **Compile & Package Artifact:** `mvn clean package`