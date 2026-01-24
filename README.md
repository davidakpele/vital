# 🏦 VitalSwap Settlement Accounts Manager

A production-ready, containerized full-stack dashboard for managing external bank settlement accounts. The system consists of a **React frontend**, a **Node.js/Express backend**, and an **NGINX-based API Gateway** that provides routing, security enforcement, and traffic control.

This project demonstrates **defense-in-depth security**, modern containerized deployment with Docker, and a clean separation between frontend, backend, and gateway layers.

---

## 🚀 Key Features

### Application Features

* **Dynamic Account Cards**: Automatically renders bank details fetched from the backend API
* **Intelligent UI Logic**:

  * Only *Zenith Bank* (non-primary, non-international) exposes the **Set as Primary** action
  * International accounts (e.g., Mercury) display a **Globe icon** and **USD badge**
  * Primary accounts display a dedicated **Primary** badge
* **Loading & Empty States**: Simulated latency with professional loading indicators
* **Responsive Layout**: Sidebar and header designed for real-world SaaS dashboards

---

## 🧱 Architecture Overview

```text
Client (Browser)
      │
      ▼
NGINX API Gateway (WAF + Rate Limiting + Security Headers)
      │
      ├── /api/*  → Node.js / Express Backend
      └── /*      → React Frontend (Static Build)
```

* **NGINX** acts as a unified entry point
* **Frontend and Backend are isolated services**
* **Security is enforced at the gateway level**, not inside application code

---

## 🛠️ Tech Stack

### Frontend

* **React.js** (Vite)
* Functional components and Hooks (`useState`, `useEffect`)
* CSS3 (Flexbox & Grid)
* SVG/Lucide icons

### Backend

* **Node.js**
* **Express.js** REST API
* **CORS** (restricted to gateway-origin traffic)

### Infrastructure

* **Docker & Docker Compose** for containerization
* **NGINX** as API Gateway and reverse proxy
* **Multi-stage Docker builds** for optimized production images

---

## 🔐 Security Architecture (NGINX API Gateway)

### Network & Infrastructure Security

* Rate limiting with burst protection
* IP blocking and blacklisting
* Real client IP detection (`X-Forwarded-For` support)
* Backend connection health monitoring

### Web Application Firewall (WAF)

* Request size limits (10MB max)
* Allowed HTTP method validation
* Blocked content-type filtering
* Header count and header size limits
* SQL injection detection (multiple patterns)
* XSS (Cross-Site Scripting) prevention
* Path traversal protection
* Malicious User-Agent detection

### Advanced SQL Injection Detection

* UNION-based SQLi patterns
* Boolean-based blind SQLi
* Time-based SQLi detection
* Stacked query prevention
* Information schema enumeration blocking
* Database function blocking (`sleep`, `benchmark`, etc.)
* Error-based SQLi patterns
* NoSQL injection detection
* SQL comment sequence blocking

### Cross-Site Scripting (XSS) Protection

* `<script>` tag detection
* JavaScript URI scheme blocking
* Event handler blocking (`onclick`, `onload`, etc.)
* Dangerous function detection (`eval`, `setTimeout`, etc.)
* DOM XSS sink protection (`innerHTML`, `document.write`)
* SVG-based XSS prevention
* Encoded and Unicode-based attack detection

### Path & File System Security

* Directory traversal protection (`../`, `..\\`)
* Sensitive file access blocking (`/etc/passwd`, etc.)
* Configuration and source file protection (`.env`, `.git`)
* Executable file blocking
* Null-byte injection prevention
* URL-encoded attack detection

### Bot & Scanner Protection

* Security scanner detection (`sqlmap`, `nikto`, `nmap`, etc.)
* Headless browser blocking
* Automated tool detection (`curl`, `wget`, `postman`)
* Vulnerability scanner identification
* Bot, crawler, and spider filtering

### Rate Limiting & Throttling

* Per-IP configurable limits
* Burst protection (10 requests / 5 seconds)
* Stricter limits on sensitive endpoints (`/login`, `/register`)
* Method-based throttling (POST/PUT/DELETE)
* Automatic IP banning
* Temporary bans (1 hour)

### Security Headers

* Content Security Policy (CSP)
* X-Content-Type-Options (`nosniff`)
* X-Frame-Options (`DENY`)
* X-XSS-Protection
* Referrer-Policy
* Permissions-Policy

### Monitoring & Metrics

* Blocked request tracking
* SQLi and XSS attempt logging
* Rate limit violation monitoring
* Active and banned IP tracking

### Request & Response Security

* Content-Length validation
* HTTP method validation
* Header count and size validation
* Content-Type validation
* JSON-only error responses
* Request ID correlation
* Timestamped structured logs

### Operational Security

* Environment-based configuration
* Backend health checks
* Startup dependency validation
* Centralized logging
* Request and response tracing

### Error Handling

* Graceful 404 handling
* Backend connection error management
* Timeout enforcement
* Malformed request rejection
* Security violations blocked with explicit reasons

> This multi-layered security model provides **defense in depth**, protecting against common and advanced web attacks while maintaining performance and usability.

---
### To run this project with docker and nginx, Use below project structure to structure the project when download or clone. follow the project
## 📂 Project Structure

```text
vitalswap-project/
├── security-firewalls/
│   └── /*       # All nginx files from deployment branch must be inside security-firewalls folder and place the docker-composer.yml file in the base directory. 
├── backend/
│   ├── data/*
│   │   └── dto.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/*
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── docker-compose.yml
└── README.md
```

---

## ⚙️ Local Development (Docker)

### Prerequisites

* Docker
* Docker Compose

### Run the Full Stack

```bash
docker-compose up --build -d
```

* Frontend available via **NGINX Gateway**
* Backend accessible internally via `/api/*`
* All traffic passes through the security layer

---

## ONCE YOU SUCCESSFULLY GET THE PROJECT STRUCTURE AND RUN THE DOCKER COMMAND. OPEN YOUR BROWSER FOR TEST

```Ngnix api-gateway url to the application
http://localhost:3100
```
## 📡 API Endpoints

### `GET /api/accounts`

Returns all linked settlement accounts.

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for details.
