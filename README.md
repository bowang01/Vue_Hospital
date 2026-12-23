# Hospital Management System

Vue frontend for a full-stack hospital operations app (Admin, Doctor, Patient). The Spring Boot API lives in the companion backend repo.

## Overview

Staff and patients share this Vue UI and a Spring Boot API. JWT login picks a role. Redis holds remaining appointment slots so a time period cannot be oversold. MySQL stores clinical and admin data. Nginx reverse-proxies `/hospital/...` to the API (the backend has no servlet context-path).

Demo data uses New Zealand-style names, mobiles, NHI / MCNZ numbers, and NZD.

This repository is the frontend (`HospitalManagerVue`). Clone the API alongside it and import `hospital_manager.sql` from that repo.

## Features

**Shared**

- JWT login for Admin, Doctor, and Patient
- English UI (Element UI)

**Admin**

- Doctor and patient CRUD, Excel import/export (EasyPOI)
- Appointment list, bed list, drug and exam catalogues
- Doctor roster by department and date
- ECharts dashboards: age bands, gender mix, department volume, recent booking counts

**Doctor**

- Today's appointments and completed visits
- Diagnosis, drugs, lab checks, extra charges
- Admit / discharge beds
- PDF visit report (iText)

**Patient**

- Register, book a slot by department and date
- View bookings, ratings, and bed stay
- Pay outstanding fees

**API guards**

- Field length and request-size limits on write paths
- Redis decrement of slot counts on `addOrder`

## Tech Stack

| Area | Stack |
| ---- | ----- |
| Frontend | Vue 2, Vue Router, Element UI, Axios, ECharts, Sass |
| Backend | Java 8, Spring Boot 2.2, MyBatis-Plus, MyBatis XML mappers |
| Auth | JWT (`java-jwt`) |
| Data | MySQL 8, Redis (Jedis) |
| Files | iText PDF, EasyPOI Excel |
| Run locally | Vue CLI 4 (`npm run serve` on 8082), Spring Boot on 9092 |
| Deploy | Docker, Docker Compose, Nginx, GitHub Actions, Hostinger VPS |

Frontend calls stay under `/hospital/...`. Dev proxy (`vue.config.js`) and Nginx strip that prefix and forward to `http://localhost:9092` (or `host.docker.internal:9092` in Docker).

## Screenshots

Add images under `docs/screenshots/` and embed them here.

| Screen | File |
| ------ | ---- |
| Login | `docs/screenshots/login.png` |
| Admin dashboard | `docs/screenshots/admin-dashboard.png` |
| Patient booking | `docs/screenshots/patient-booking.png` |
| Doctor consult | `docs/screenshots/doctor-consult.png` |

```markdown
![Login](docs/screenshots/login.png)
![Admin dashboard](docs/screenshots/admin-dashboard.png)
```

## Getting Started

### Requirements

- Node.js 18+ (Node 17+ needs the OpenSSL legacy provider already in `npm run serve`)
- JDK 8
- Maven 3.6+
- MySQL 8
- Redis 6+
- npm (official registry: `https://registry.npmjs.org/`)

### 1. Database

Create schema `hospital_manager`, then import seed data from the API repo (`hospital_manager.sql`):

```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS hospital_manager CHARACTER SET utf8mb4;"
mysql -u root -p hospital_manager < hospital_manager.sql
```

Default Spring datasource is `root` / `root` on `127.0.0.1:3306`. Override with `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`.

### 2. Redis

Start Redis on `127.0.0.1:6379`. Host and port can be overridden with `REDIS_HOST` and `REDIS_PORT`.

### 3. Backend

In the API project:

```bash
mvn spring-boot:run
```

API: `http://localhost:9092` (example: `POST /patient/login`).

### 4. Frontend

```bash
npm install --registry=https://registry.npmjs.org/
npm run serve
```

UI: `http://localhost:8082`. Vue CLI proxies `/hospital` to port 9092 and strips the prefix.

### Demo accounts

Password for all of these is `123456`.

| Role | Account ID | Name |
| ---- | ---------- | ---- |
| Admin | `22401990` | Demo Administrator |
| Doctor | `1000` | James Wilson |
| Patient | `2000` | Liam Thompson |

## Testing

There is no automated unit or e2e suite. Smoke-test locally:

1. Log in as each role with the demo accounts.
2. Patient: book a slot (confirm remaining count drops; booking again when 0 should fail).
3. Doctor: open today's list, add diagnosis / drugs / checks, export PDF.
4. Admin: open dashboards, edit a doctor, import/export Excel if needed.
5. Confirm `/hospital/patient/login` from the browser reaches `/patient/login` on 9092.

## Deployment

Push `master` to run GitHub Actions (`hostinger/deploy-on-vps@v2`) and rebuild Compose on the VPS (`project-name: hospital-front`).

Nginx listens on 8082, joins external Docker network `proxy`, rewrites `/hospital/(.*)` to `/$1`, and proxies to `host.docker.internal:9092`. The API must be reachable on host port **9092** (or change `nginx.conf` if the API is published on 19092).

GitHub secrets / variables: `HOSTINGER_API_KEY`, `HOSTINGER_VM_ID`.

## Live Demo

Hosted on a Hostinger VPS (Docker Compose + GitHub Actions).

Replace this line with the public URL when you publish it, for example:

`https://<your-hostinger-host>/`
