# Exam Project

Full-stack exam project with:

- Node.js + Express backend
- PostgreSQL database through Docker
- React + Vite frontend
- Cookie-based JWT authentication
- Layered backend structure: routes, controllers, services, repositories
- Zod request validation
- ESLint and Prettier setup for both backend and frontend

## 1. Quick Start

```bash
docker compose up -d

cd backend
npm install
npm run dev
```

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Application URLs:

| App | URL |
| --- | --- |
| Backend | `http://localhost:3000` |
| Frontend | `http://localhost:5173` |
| pgAdmin | `http://localhost:5050` |

Before submitting:

```bash
cd backend
npm run lint
npm run format:check

cd ../frontend
npm run lint
npm run format:check
npm run build
```

## 2. Database

```bash
docker compose up -d
```

This starts:

| Service | URL / Port | Description |
| ------- | ---------- | ----------- |
| Postgres | `localhost:5432` | Main database |
| pgAdmin | `http://localhost:5050` | Database UI |

pgAdmin login:

```txt
Email: admin@admin.com
Password: admin
```

Useful Docker commands:

```bash
docker compose ps
docker compose logs -f
docker compose down
docker compose down -v
```

Use `docker compose down -v` when you want to wipe the database volume and rerun `backend/db/init.sql` from scratch.

## 3. Backend

Go to the backend folder:

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env

PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=postgres

JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d


Start the backend:

```bash
npm run dev
```

Backend runs on:

```txt
http://localhost:3000
```

## 4. Frontend

Open a new terminal and go to the frontend folder:

```bash
cd frontend
npm install
```

Create a `.env` file in `frontend/`:

```env
VITE_API_URL=http://localhost:3000/api/v1
```

Start the frontend:

```bash
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```



```bash
docker compose down -v
docker compose up -d
```

## 6. Project Structure

```txt
backend/
├── controllers/          # HTTP request/response handlers
├── db/
│   ├── db.js             # PostgreSQL connection
│   └── init.sql          # Database schema and seed users
├── middleware/
│   ├── authMiddleware.js # protect and restrictTo middleware
│   ├── errorHandler.js   # Global error handler
│   └── validate.js       # Zod validation middleware
├── repositories/         # SQL queries
├── routes/               # Express routers
├── services/             # Business logic
├── utils/
│   └── AppError.js       # Custom operational error
├── validation/           # Zod schemas
├── app.js                # Express app setup
└── server.js             # Server entry point

frontend/
├── src/
│   ├── api/
│   │   ├── axios.js      # Shared axios client
│   │   ├── authApi.js    # Auth API requests
│   │   └── exampleApi.js # Example API request structure
│   ├── components/
│   │   └── AuthPanel.jsx # Simple auth test component
│   ├── App.jsx
│   └── main.jsx
└── vite.config.js
```

## 7. Architecture

The backend follows a layered pattern:

```txt
HTTP Request
    ↓
Route
    ↓
Validation / Middleware
    ↓
Controller
    ↓
Service
    ↓
Repository
    ↓
Database
```

Each layer has a separate job:

| Layer | Responsibility |
| ----- | -------------- |
| Route | Defines endpoint paths and attaches middleware |
| Validation | Validates request body, params, and query |
| Controller | Handles HTTP request and response |
| Service | Contains business logic |
| Repository | Contains SQL queries |
| Database | Stores data |


## 8. API Routes

All backend routes are prefixed with:

```txt
/api/v1
```

### Auth

| Method | Path | Description |
| ------ | ---- | ----------- |
| `POST` | `/api/v1/auth/signup` | Register a new user |
| `POST` | `/api/v1/auth/login` | Login and receive JWT cookie |
| `POST` | `/api/v1/auth/logout` | Clear JWT cookie |
| `GET` | `/api/v1/auth/me` | Get current logged-in user |

### Examples

The `examples` routes are included as a backend/frontend flow reference.

| Method | Path | Description |
| ------ | ---- | ----------- |
| `GET` | `/api/v1/examples` | Get all examples |
| `GET` | `/api/v1/examples/:id` | Get one example by ID |
| `POST` | `/api/v1/examples` | Create an example |
| `PATCH` | `/api/v1/examples/:id` | Update an example |
| `DELETE` | `/api/v1/examples/:id` | Delete an example |

Note: the `examples` database table is not created in `init.sql`.

## 9. Available Scripts

### Backend

Run from `backend/`:

```bash
npm run dev           # Start backend with nodemon
npm run start         # Start backend with node
npm run lint          # Run ESLint
npm run format        # Format files with Prettier
npm run format:check  # Check Prettier formatting
```

### Frontend

Run from `frontend/`:

```bash
npm run dev           # Start Vite dev server
npm run build         # Build frontend
npm run preview       # Preview production build
npm run lint          # Run ESLint
npm run format        # Format files with Prettier
npm run format:check  # Check Prettier formatting
```

## 10. Environment Safety

Do not commit real `.env` files. Keep only example values in documentation.
