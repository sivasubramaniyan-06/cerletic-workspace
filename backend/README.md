# Cerletic Workspace - Backend API

Backend REST API for the Cerletic Workspace internal company management portal.

## Tech Stack

- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Architecture**: MVC / Modular

## Quick Start

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Run database migrations
npm run migrate

# Seed dummy data
npm run seed

# Start development server
npm run dev
```

## Project Structure

```
src/
├── config/         # Configuration files
├── controllers/    # Request handlers
├── middleware/     # Express middleware
├── models/         # Database models
├── routes/         # API route definitions
├── services/       # Business logic layer
├── utils/          # Helper utilities
├── validators/     # Request validation
└── database/       # Migrations & seeders
```

## API Endpoints

### Dashboard
- `GET /api/dashboard/founder` - Founder overview
- `GET /api/dashboard/employee` - Employee stats

### Projects
- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks
- `GET /api/tasks` - List tasks
- `POST /api/tasks` - Create task
- `GET /api/tasks/:id` - Get task
- `PUT /api/tasks/:id` - Update task
- `PATCH /api/tasks/:id/status` - Update status
- `DELETE /api/tasks/:id` - Delete task

### Employees
- `GET /api/employees` - List employees
- `GET /api/employees/:id` - Get employee
- `POST /api/employees` - Create employee
- `PUT /api/employees/:id` - Update employee

### Announcements
- `GET /api/announcements` - List announcements
- `POST /api/announcements` - Create announcement
- `GET /api/announcements/:id` - Get announcement
- `DELETE /api/announcements/:id` - Delete announcement

### Company
- `GET /api/company` - Company info
- `GET /api/company/policies` - Policies
- `GET /api/company/documents` - Documents

## Environment Variables

See `.env.example` for required variables.

## License

Proprietary - Cerletic Automation
