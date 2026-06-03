# HeartVision Backend API

Production-ready Node.js/Express.js backend API for AI-powered heart disease detection from X-ray images.

## Features

- 🔐 **Authentication** — JWT-based auth with access + refresh tokens
- 👤 **Profile Management** — Patient and Doctor profile CRUD
- 🔬 **Detection Flow** — 5-step detection: Upload → AI Analysis → Choose Doctor → Add Notes → Verification
- 🩺 **Doctor Verification** — Queue management, clinical notes, approve/reject
- 📊 **Dashboard** — Role-based statistics for Patient and Doctor
- 👨‍⚕️ **Doctor Directory** — Search, list, and view doctor profiles
- 📄 **Swagger API Docs** — Auto-generated OpenAPI 3.0 documentation

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Sequelize
- **Auth**: JWT (jsonwebtoken + bcrypt)
- **Validation**: express-validator
- **File Upload**: Multer
- **Docs**: swagger-jsdoc + swagger-ui-express

## Getting Started

### Prerequisites

- Node.js >= 18
- PostgreSQL >= 14

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Create PostgreSQL database
# Using psql:
# CREATE DATABASE heartvision_db;

# 3. Copy environment file
cp .env.example .env
```

### Configure `.env`

Buka file `.env` dan sesuaikan dengan konfigurasi PostgreSQL kamu:

```env
# Server
NODE_ENV=development
PORT=3000
API_PREFIX=/api

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=admin
DB_NAME=heartvision_db

# JWT (ganti dengan secret key yang aman di production)
JWT_ACCESS_SECRET=heartvision_access_secret_2024
JWT_REFRESH_SECRET=heartvision_refresh_secret_2024
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d

# AI Service (placeholder, akan dipakai saat integrasi model ML)
AI_SERVICE_URL=http://localhost:5000/api/predict

# Upload
MAX_FILE_SIZE=10485760
UPLOAD_DIR=src/uploads
```

### Run Migrations & Seed

```bash
# 4. Run migrations (buat tabel di database)
npm run migrate

# 5. Seed demo data (opsional, untuk testing)
npm run seed

# 6. Start development server
npm run dev
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment | `development` |
| `PORT` | Server port | `3000` |
| `DB_HOST` | PostgreSQL host | `localhost` |
| `DB_PORT` | PostgreSQL port | `5432` |
| `DB_USER` | PostgreSQL user | `postgres` |
| `DB_PASSWORD` | PostgreSQL password | `admin` |
| `DB_NAME` | Database name | `heartvision_db` |
| `JWT_ACCESS_SECRET` | JWT access token secret | — |
| `JWT_REFRESH_SECRET` | JWT refresh token secret | — |
| `JWT_ACCESS_EXPIRY` | Access token expiry | `15m` |
| `JWT_REFRESH_EXPIRY` | Refresh token expiry | `7d` |

## API Documentation

Once the server is running, visit:

- **Swagger UI**: [http://localhost:3000/api-docs](http://localhost:3000/api-docs)
- **Health Check**: [http://localhost:3000/api/health](http://localhost:3000/api/health)

## Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Patient | elena@example.com | password123 |
| Patient | nathan@example.com | password123 |
| Doctor | siti.aminah@example.com | password123 |
| Doctor | ahmad.rizki@example.com | password123 |
| Doctor | maya.putri@example.com | password123 |

## API Endpoints (25 total)

### Auth (`/api/auth`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Register patient/doctor |
| POST | `/login` | Login with email + password |
| POST | `/logout` | Revoke refresh token |
| POST | `/refresh-token` | Refresh access token |
| GET | `/me` | Get current user |
| PUT | `/change-password` | Change password |

### Users (`/api/users`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/profile` | Get full profile |
| PUT | `/profile` | Update profile |
| POST | `/profile/avatar` | Upload profile photo (doctor) |

### Doctors (`/api/doctors`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | List doctors (search + pagination) |
| GET | `/:id` | Get doctor detail + schedule |
| PUT | `/schedule` | Update practice schedule (doctor) |

### Predictions (`/api/predictions`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/upload` | Upload X-ray → AI analysis |
| GET | `/` | List patient's predictions |
| GET | `/:id` | Get prediction detail |
| PUT | `/:id/select-doctor` | Select doctor (Step 3) |
| PUT | `/:id/notes` | Add patient notes (Step 4) |
| DELETE | `/:id` | Delete prediction |

### Verifications (`/api/verifications`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/queue` | Get verification queue |
| GET | `/history` | Get patient history |
| GET | `/:id` | Get verification detail |
| PUT | `/:id/verify` | Approve + clinical notes |

### Dashboard (`/api/dashboard`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/patient` | Patient dashboard stats |
| GET | `/doctor` | Doctor dashboard stats |

## Project Structure

```
backend/
├── .env
├── .env.example
├── .sequelizerc
├── package.json
├── README.md
└── src/
    ├── app.js
    ├── server.js
    ├── config/
    ├── controllers/
    ├── services/
    ├── repositories/
    ├── middlewares/
    ├── routes/
    ├── models/
    ├── migrations/
    ├── seeders/
    ├── validators/
    ├── docs/
    ├── utils/
    └── uploads/
```
