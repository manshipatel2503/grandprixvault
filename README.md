# GrandPrixVault

A comprehensive Formula 1 data management and visualization platform that provides historical race data, driver statistics, and real-time updates.

## 🏎️ Project Overview

GrandPrixVault is a full-stack application that aggregates and presents Formula 1 racing data in an intuitive and user-friendly interface. The platform provides historical race data, driver statistics, team information, and real-time updates from the current F1 season.

## 🌐 Deployment

App is deployed to fly.io

- Backend API: [https://grandprix-backend.fly.dev/](https://grandprix-backend.fly.dev/)
- Frontend Application: [https://grandprix-frontend.fly.dev/](https://grandprix-frontend.fly.dev/)

## 🏗️ Architecture

The project is structured into three main components:

```
GrandPrixVault/
├── backend/         # Node.js/Express backend with Prisma ORM
├── frontend/        # React-based frontend application
└── infrastructure/  # Infrastructure and deployment configurations
```

## 🚀 Getting Started

### Prerequisites

- Docker
- Docker Compose
- Git

### Quick Start with Docker Compose

* To run the project using Docker Compose

. This will set up all necessary services including the database, backend, and frontend.

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd GrandPrixVault
   ```

2. Environment Setup:

   - The project includes `.env.example` files in both `backend/` and `frontend/` directories
   - Rename `.env.example` to .env in `backend/` and `frontend/` directories
     
     or using command line

     ```bash
     # For backend
     cp backend/.env.example backend/.env

     # For frontend
     cp frontend/.env.example frontend/.env
     ```

3. Start all services:

   ```bash
   cd infrastructure
   docker-compose up --build
   ```

   on docker compose up seed script runs that might take some time to feed data to database on first run

4. Access the applications:

   - Frontend: http://localhost:4300
   - Backend API: http://localhost:3000
   - Database: localhost:5432
   - Swagger api-doc: http://localhost:3000/api-docs

5. To stop all services:
   ```bash
   cd infrastructure
   docker-compose down
   ```

## 📚 API Documentation

The backend provides a RESTful API with the following main endpoints:

- `/api/drivers` - Driver information and statistics
- `/api/teams` - Team information and performance data
- `/api/races` - Race results and schedules
- `/api/seasons` - Season data and standings

For detailed API documentation, refer to the [API Documentation](./backend/docs/api.md).
Database diagram ![Database Schema](./backend/docs/images/db-diagram.png)

## 🧪 Testing

### Backend Tests

```bash
cd backend
npm test
```

### Frontend Tests

```bash
cd frontend
npm test
```

## Technologies Used

### Backend

- **Node.js & Express**: Core server framework
- **TypeScript**: For type-safe development
- **Prisma**: ORM for database operations
- **PostgreSQL**: Primary database for storing F1 data
- **Redis**: Caching layer for improved performance
- **Jest**: Testing framework
- **ESLint & Prettier**: Code quality and formatting
- **Winston**: Logging system
- **Docker**: Containerization

### Frontend

- **React**: UI framework
- **TypeScript**: Type-safe development
- **Vite**: Build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **React Query**: Data fetching and caching
- **React Router**: Client-side routing
- **Docker**: Containerization

### Infrastructure

- **Docker Compose**: Multi-container orchestration
- **Nginx**: Reverse proxy and load balancing
- **GitHub Actions**: CI/CD pipeline

## Architecture

### System Overview

The Grand Prix Vault system follows a modern microservices architecture with the following key components:

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│                 │     │                 │     │                 │
│  Frontend App   │◄────┤   Backend API   │◄────┤  External API   │
│  (React/Vite)   │     │  (Node/Express) │     │   (Ergast F1)   │
│                 │     │                 │     │                 │
└─────────────────┘     └─────────────────┘     └─────────────────┘
        ▲                       ▲
        │                       │
        ▼                       │
┌─────────────────┐             │
│                 │             │
│   Nginx Proxy   │             │
│                 │             │
└─────────────────┘             │
                                │
                        ┌───────┴───────┐
                        │               │
                        ▼               ▼
                ┌─────────────┐ ┌─────────────┐
                │             │ │             │
                │ PostgreSQL  │ │    Redis    │
                │             │ │             │
                └─────────────┘ └─────────────┘
```

### Component Details

#### Frontend Layer

- **React Application**: Single-page application built with React and TypeScript
- **State Management**: React Query for server state, React Context for UI state, navigation state
- **Routing**: React Router for client-side navigation
- **Styling**: Tailwind CSS for responsive and modern UI
- **Build System**: Vite for fast development and optimized production builds

#### Backend Layer

- **API Server**: Express.js application with TypeScript
- **Data Access**: Prisma ORM for type-safe database operations
- **Caching**: Redis for performance optimization
- **Error Handling**: Global error middleware with custom error types
- **Validation**: Zod for request/response validation
- **Logging**: Winston for structured logging

#### Data Layer

- **Primary Database**: PostgreSQL for persistent storage
- **Caching Layer**: Redis for temporary data storage
- **External Data**: Integration with Ergast F1 API
- **Data Models**:
  - Seasons
  - Races
  - Drivers
  - Teams
  - Circuits
  - Results

#### Infrastructure Layer

- **Containerization**: Docker for consistent environments
- **Orchestration**: Docker Compose for local development
- **CI/CD**: GitHub Actions for automated testing and deployment

### Data Flow

1. Client requests data through the frontend application
2. Backend checks Redis cache for requested data
3. If cache miss, data is fetched from PostgreSQL
4. If data doesn't exist in PostgreSQL, it's fetched from Ergast F1 API
5. Response is cached in Redis and returned to the client
6. Frontend updates the UI with the received data

### Security Features

- Input validation using Zod
- Rate limiting on API endpoints
- CORS configuration
- Environment variable management
- Type-safe database operations with Prisma

### Performance Optimizations

- Redis caching for frequently accessed data
- Efficient database queries with Prisma
- Frontend code splitting and lazy loading
- Optimized Docker images
