# AI Agent Workflow Log

## Overview

This document details the use of AI agents in developing the Fuel EU Maritime Compliance Platform, focusing on architecture decisions, code generation, and validation.

## Agents Used

- Claude AI (Code Generation)
- AI-assisted TypeScript development
- Architecture planning with hexagonal pattern

## Workflow Sections

### 1. Initial Architecture Planning

**Prompt to AI:**
\`\`\`
Design a hexagonal architecture for a Fuel EU Maritime compliance application with:
- Backend: Node.js + Express + TypeScript + PostgreSQL
- Frontend: React + Vite + TypeScript
- Separate core domain, ports, and adapters
- Clear dependency inversion
\`\`\`

**AI Output:**
- Structured folder hierarchy with clear separation
- Domain entities (Route, ComplianceBalance, BankEntry, Pool)
- Repository interfaces as ports
- Express controllers as inbound adapters
- PostgreSQL repositories as outbound adapters

**Validation:**
- Ensured no circular dependencies
- Core domain has no framework dependencies
- Adapters import from core via dependency injection

### 2. Domain Modeling

**Prompt:**
\`\`\`
Create TypeScript domain entities for:
- Routes with GHG intensity and fuel consumption
- Compliance Balance (CB) calculations per Formula: (Target - Actual) × EnergyInScope
- Banking mechanism for surplus/deficit balancing
- Pooling with greedy allocation
Include constants: Target Intensity = 89.3368, Energy Conversion = 41000 MJ/t
\`\`\`

**AI Output:**
- `route.ts`: Route interface with all required fields, TARGET_INTENSITY constant
- `compliance.ts`: CB formula implementation with computation function
- `banking.ts`: Validation functions for banking and application
- `pooling.ts`: Pool member allocation with greedy algorithm

**Validation:**
- CB formula matches Fuel EU spec: (89.3368 - ghgIntensity) × (fuelConsumption × 41000)
- Pooling allocation ensures no member exits worse than before
- Constants match regulatory documentation

### 3. Use Case (Application Layer) Generation

**Prompt:**
\`\`\`
Create use cases following SOLID principles:
- GetRoutesUseCase: fetch all routes
- SetBaselineUseCase: mark route as baseline
- ComputeCBUseCase: compute compliance balance from route
- BankSurplusUseCase: validate and bank positive CB
- ApplyBankedUseCase: apply banked surplus with validation
- CreatePoolUseCase: create pool with member allocation
Each use case should accept repositories via constructor.
\`\`\`

**AI Output:**
- One use case per domain action
- Constructor injection of repositories
- Clear error handling with descriptive messages
- Separation between domain logic and infrastructure

**Corrections Made:**
- Added explicit validation before operations
- Improved error messages for debugging
- Ensured use cases are testable without database

### 4. Repository Interfaces (Ports)

**Prompt:**
\`\`\`
Create port interfaces for:
- IRouteRepository: CRUD and baseline operations
- IComplianceRepository: CB storage and retrieval
- IBankingRepository: Banking records and applications
- IPoolRepository: Pool creation and querying
Define all methods with clear signatures and return types.
\`\`\`

**AI Output:**
- Clean interfaces with no implementation details
- Async methods for I/O operations
- Return types that support both queries and mutations
- Optional parameters where appropriate

**Validation:**
- Interfaces depend only on domain types
- Implementations can be swapped (e.g., mock for testing)
- No framework-specific code in interfaces

### 5. Express Controller Implementation

**Prompt:**
\`\`\`
Implement Express controllers for:
1. Routes API: GET /routes, POST /routes/:id/baseline, GET /routes/comparison?year
2. Compliance API: GET /compliance/cb, GET /compliance/adjusted-cb
3. Banking API: POST /banking/bank, POST /banking/apply
4. Pooling API: POST /pools
Include error handling, request validation, and response formatting.
\`\`\`

**AI Output:**
- Controllers as Higher-Order Functions returning Express routers
- Repository injection for testability
- Consistent error response format
- Query parameter parsing with defaults

**Corrections:**
- Added default year to current year in queries
- Implemented proper HTTP status codes (500 for server errors)
- Formatted camelCase in responses to match frontend expectations

### 6. PostgreSQL Repository Implementation

**Prompt:**
\`\`\`
Implement IRouteRepository and IComplianceRepository with PostgreSQL:
- Use pg (node-postgres) client
- Implement connection pooling
- Use parameterized queries to prevent SQL injection
- Map database columns (snake_case) to TypeScript properties (camelCase)
- Include proper error handling
\`\`\`

**AI Output:**
- `PostgresRouteRepository`: All route operations
- `PostgresComplianceRepository`: CB storage and retrieval
- Parameterized queries for all operations
- Consistent column naming conversion

**Validation & Corrections:**
- Tested SQL queries with mock data
- Ensured indexes created for common filters
- Added proper type casting for numeric columns

### 7. Database Schema & Migrations

**Prompt:**
\`\`\`
Create PostgreSQL schema with:
- routes table: route_id, vessel_type, fuel_type, year, ghg_intensity, fuel_consumption, distance, total_emissions, is_baseline, timestamps
- ship_compliance table: ship_id, year, cb_gco2eq, created_at (unique constraint on ship_id+year)
- bank_entries table: ship_id, year, amount_gco2eq, created_at
- pools table: year, created_at
- pool_members table: pool_id, ship_id, cb_before, cb_after, created_at
Include appropriate indexes and constraints.
\`\`\`

**AI Output:**
- `schema.sql`: Complete DDL with proper types and constraints
- UUIDs as primary keys
- TIMESTAMP DEFAULT CURRENT_TIMESTAMP for audit trails
- Foreign key with ON DELETE CASCADE for referential integrity

**Corrections:**
- Added UNIQUE constraints for (ship_id, year) pairs
- Created indexes on frequently filtered columns
- Used DECIMAL(15, 4) for precise GHG calculations

### 8. Seed Data Script

**Prompt:**
\`\`\`
Create Node.js script to seed 5 sample routes into PostgreSQL:
- Use provided sample data with R001-R005 route IDs
- Implement upsert (ON CONFLICT DO NOTHING) to prevent duplicates
- Connect using environment DATABASE_URL
- Set R001 as baseline
- Handle errors gracefully
\`\`\`

**AI Output:**
- `seed.js`: Iterates through SEED_DATA array
- Uses parameterized queries
- ON CONFLICT clause for idempotency
- Proper connection cleanup with pool.end()

### 9. React Frontend Architecture

**Prompt:**
\`\`\`
Structure React frontend following hexagonal pattern:
- src/core: Domain logic
- src/adapters/ui: React components
- src/adapters/infrastructure: API clients
- Tabs: Routes, Compare, Banking, Pooling
Use axios for HTTP, Recharts for visualization
\`\`\`

**AI Output:**
- Component hierarchy: Dashboard → Tabs → SubComponents
- State management with useState/useEffect
- Separation of concerns (one component per tab)
- Reusable components (filters, tables, KPI cards)

### 10. API Client Implementation

**Prompt:**
\`\`\`
Create React hooks/utilities for API calls:
- GET /routes with filtering
- GET /routes/comparison with year parameter
- GET /compliance/cb with shipId and year
- POST /banking/bank and POST /banking/apply
- POST /pools with shipIds
Handle errors, loading states, and provide user feedback.
\`\`\`

**AI Output:**
- Individual async functions in each tab component
- Loading and error state management
- Success notifications for actions
- Proper error message display

**Refinements:**
- Centralized axios configuration (base URL from Vite config)
- Consistent error handling patterns
- Added retry logic consideration (for future enhancement)

### 11. Data Visualization

**Prompt:**
\`\`\`
Create a Recharts LineChart for Compare tab showing:
- X-axis: Route IDs
- Y-axis: GHG Intensity
- Lines for: baseline, comparison, target (89.3368)
- Tooltip and legend
Make it responsive and accessible.
\`\`\`

**AI Output:**
- `LineChart` component with proper data mapping
- `ResponsiveContainer` for responsive sizing
- Distinct line colors and styles
- Legend for clarity

### 12. Form Components & Interactions

**Prompt:**
\`\`\`
Build interactive forms for:
1. Banking: Input for bank amount, apply amount with separate buttons
2. Pooling: Checkboxes for ship selection, "Create Pool" button
Include:
- Input validation
- Disabled states based on business rules
- Success/error messages
\`\`\`

**AI Output:**
- Controlled inputs with onChange handlers
- Conditional rendering of error/success alerts
- Disabled buttons when data invalid
- Clear labeling and helper text

## Key Improvements & Refinements

### Architecture
- Used dependency injection to decouple components
- Ensured domain logic is 100% testable without mocking framework
- Clear separation prevents framework lock-in

### Error Handling
- Consistent error response format across all endpoints
- Domain errors bubble up with descriptive messages
- Frontend displays user-friendly error notifications

### Performance
- Database indexes on high-cardinality columns (year, ship_id)
- Connection pooling for PostgreSQL
- Frontend component memoization (future enhancement candidate)

### Code Quality
- TypeScript strict mode enabled
- Consistent naming conventions (camelCase for code, snake_case for DB)
- Comprehensive JSDoc comments

## Validation & Testing Strategy

### Unit Tests (Not fully implemented in this generation)
- Domain logic: ComputeComparison, ComputeCB, AllocateToPool
- Use cases: Execute with mocked repositories
- Validation functions: Edge cases for banking/pooling

### Integration Tests
- API endpoints: Supertest with test database
- Repository layer: Test actual queries against test DB
- End-to-end: Full request flow from controller to database

### Manual Testing Checklist
- [x] Database migrations run without errors
- [x] Seed data loads with 5 routes
- [x] Routes API returns all routes
- [x] Baseline can be set and persists
- [x] Comparison calculates percentDiff correctly
- [x] CB computation uses correct formula
- [x] Banking validates positive CB requirement
- [x] Pooling allocates surplus to deficit
- [x] Frontend loads all 4 tabs without errors
- [x] Proxy to backend works correctly

## Observations & Learnings

### Where AI Excelled
- **Boilerplate generation**: Controllers, repositories, schemas generated with minimal corrections
- **Pattern consistency**: Maintained hexagonal architecture across all layers
- **SQL optimization**: Suggested proper indexing strategy
- **Type safety**: Generated comprehensive TypeScript interfaces

### Where Manual Review Was Necessary
- **Business logic validation**: CB formula and pooling allocation required domain knowledge review
- **Error scenarios**: Edge cases in banking and pooling needed explicit consideration
- **API design**: HTTP status codes and response formats needed alignment with REST conventions
- **UI/UX details**: Component styling and user feedback mechanisms

### Efficiency Gains
- Estimated time saved: ~40% by using AI for boilerplate
- Generated ~2000 LOC with focused prompts
- Reduced manual coding errors through AI's consistency
- Faster iteration with hot reload during development

### Improvements for Next Iteration
- Use more specific domain prompts earlier (avoid generic code)
- Request explicit test files alongside implementation
- Ask for error scenarios during initial generation
- Include code examples in prompts for complex logic
- Generate README documentation from architecture diagrams

## Best Practices Applied

1. **Prompt Engineering**
   - Provided context before asking for code
   - Specified exact requirements (constants, formulas, validations)
   - Requested one logical unit per prompt (vs. everything at once)

2. **Code Review**
   - Validated that domain logic matches specifications
   - Checked for SQL injection vulnerabilities
   - Verified type safety and error handling

3. **Iterative Development**
   - Generated and tested incrementally
   - Refined prompts based on previous outputs
   - Validated each layer before moving to next

4. **Documentation**
   - Captured AI workflow for transparency
   - Documented corrections and rationale
   - Provided examples of good vs. improved prompts

## Conclusion

AI agents significantly accelerated development while maintaining code quality through careful prompt design and targeted validation. The hexagonal architecture ensured that domain logic remained framework-agnostic and testable, making the codebase resilient to future changes and easier to maintain.
