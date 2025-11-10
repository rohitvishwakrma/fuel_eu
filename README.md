# Fuel EU Maritime Compliance Platform

A full-stack application for managing Fuel EU Maritime compliance, including routes management, compliance balance (CB) tracking, banking, and pooling operations.

## Architecture Overview

This project follows **Hexagonal Architecture (Ports & Adapters)** pattern:

- **Backend**: Node.js + Express + TypeScript + PostgreSQL
- **Frontend**: React 18 + Vite + TypeScript + TailwindCSS
- **Database**: PostgreSQL with migrations and seed scripts

### Project Structure

\`\`\`
fueleu-maritime/
├── backend/
│   ├── src/
│   │   ├── core/
│   │   │   ├── domain/           # Business logic entities
│   │   │   ├── ports/            # Interfaces for repositories
│   │   │   └── application/      # Use cases
│   │   ├── adapters/
│   │   │   ├── inbound/http/     # Express controllers
│   │   │   └── outbound/postgres/ # Database repositories
│   │   ├── infrastructure/
│   │   │   └── server/           # Express server setup
│   │   └── shared/               # Error classes, utilities
│   ├── scripts/
│   │   ├── schema.sql            # Database schema
│   │   ├── migrate.js            # Run migrations
│   │   └── seed.js               # Seed data
│   └── package.json
└── frontend/
    ├── src/
    │   ├── core/                 # Business logic
    │   ├── adapters/
    │   │   └── ui/               # React components
    │   ├── shared/               # Utilities
    │   ├── main.tsx
    │   └── index.css
    └── package.json
\`\`\`

## Prerequisites

- **Node.js**: 18.17.0 or higher
- **npm**: 9.6.0 or higher
- **PostgreSQL**: 14+ (local or remote)

### Version Management

Use `.nvmrc` file to manage Node.js versions:

\`\`\`bash
# Install nvm if not already installed
# https://github.com/nvm-sh/nvm

# Use correct Node version
nvm install 18.17.0
nvm use 18.17.0

# Verify
node --version  # v18.17.0
npm --version   # 9.6.0+
\`\`\`

## Installation

### Backend Setup

\`\`\`bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your PostgreSQL credentials
# DATABASE_URL=postgresql://user:password@localhost:5432/fueleu
\`\`\`

### Database Setup

\`\`\`bash
cd backend

# Run migrations (creates tables and indexes)
npm run db:migrate

# Seed initial data
npm run db:seed
\`\`\`

### Frontend Setup

\`\`\`bash
cd frontend

# Install dependencies
npm install
\`\`\`

## Running the Application

### Start Backend Server

\`\`\`bash
cd backend

# Development mode (with hot reload)
npm run dev

# Production build
npm run build
npm start

# Server will run on http://localhost:3001
\`\`\`

### Start Frontend Development Server

In a new terminal:

\`\`\`bash
cd frontend

# Development mode with hot reload
npm run dev

# Production build
npm run build
npm run preview

# Application will run on http://localhost:3000
\`\`\`

### Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **API Health**: http://localhost:3001/health

## API Endpoints

### Routes
- `GET /routes` - Get all routes
- `POST /routes/:id/baseline` - Set a route as baseline
- `GET /routes/comparison?year=YYYY` - Get comparison data vs baseline

### Compliance
- `GET /compliance/cb?shipId=ID&year=YYYY` - Get compliance balance
- `GET /compliance/adjusted-cb?shipId=ID&year=YYYY` - Get adjusted CB after banking

### Banking
- `GET /banking/records?shipId=ID&year=YYYY` - Get banking records
- `POST /banking/bank` - Bank positive compliance balance
- `POST /banking/apply` - Apply banked surplus to deficit

### Pooling
- `POST /pools` - Create a compliance pool
- `GET /pools/:id` - Get pool details

## Testing

### Backend Tests

\`\`\`bash
cd backend

# Run all tests
npm test

# Run tests with UI
npm test:ui

# Watch mode
npm test -- --watch
\`\`\`

### Frontend Tests

\`\`\`bash
cd frontend

# Run all tests
npm test

# Watch mode
npm test -- --watch
\`\`\`

## Code Quality

### Linting

\`\`\`bash
cd backend
npm run lint

cd ../frontend
npm run lint
\`\`\`

### Formatting

\`\`\`bash
cd backend
npm run format

cd ../frontend
npm run format
\`\`\`

## Environment Variables

### Backend (.env)

\`\`\`env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/fueleu

# Server
PORT=3001
NODE_ENV=development
API_URL=http://localhost:3001
\`\`\`

### Frontend Proxy

The frontend is configured to proxy `/api` requests to the backend in `vite.config.ts`.

## Database Schema

### Tables

- **routes**: Maritime route data with GHG intensity metrics
- **ship_compliance**: Computed compliance balance snapshots
- **bank_entries**: Banked surplus records
- **pools**: Pooling groups for shared compliance
- **pool_members**: Members and allocations within pools

All timestamps use UTC. Primary keys are UUIDs.

## Key Features

### Routes Tab
- View all maritime routes with vessel and fuel type information
- Filter by vessel type, fuel type, and year
- Set baseline route for comparisons

### Compare Tab
- Compare baseline vs other routes
- View GHG intensity compliance against target (89.3368 gCO₂e/MJ)
- Visual chart representation of comparisons
- Compliance status indicators

### Banking Tab
- View current compliance balance
- Bank positive compliance balances
- Apply banked surplus to deficit positions
- Real-time balance calculations

### Pooling Tab
- Group multiple ships for shared compliance
- Automatic allocation of surplus to deficit members
- Pool validity checking
- Member-by-member CB allocation tracking

## Performance Considerations

- Database queries use indexes for common filters
- API responses are JSON with minimal payload sizes
- Frontend uses Recharts for efficient data visualization
- Vite provides fast HMR during development

## Security

- SQL queries use parameterized statements to prevent injection
- Environment variables for sensitive configuration
- CORS configured on backend
- Input validation on all endpoints

## Troubleshooting

### Database Connection Error

\`\`\`bash
# Verify PostgreSQL is running
psql -U postgres

# Check DATABASE_URL format
# postgresql://username:password@host:port/database
\`\`\`

### Port Already in Use

\`\`\`bash
# Backend (port 3001)
lsof -i :3001
kill -9 <PID>

# Frontend (port 3000)
lsof -i :3000
kill -9 <PID>
\`\`\`

### Build Errors

\`\`\`bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
\`\`\`

## Resources

- [Fuel EU Maritime Regulation (EU) 2023/1805](https://eur-lex.europa.eu/eli/reg/2023/1805/oj)
- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Recharts Documentation](https://recharts.org/)

## License

MIT

## Support

For issues or questions, please refer to AGENT_WORKFLOW.md for development notes and REFLECTION.md for implementation insights.
"# fuel_eu" 
