# Cerletic Workspace

**Internal Company Management Portal for Cerletic Automation**

A production-ready internal portal for founders and employees to manage projects, assign work, track progress, and share company information.

## 🏗️ Project Structure

```
cerletic-workspace/
├── backend/                    # Node.js + Express API
│   ├── src/
│   │   ├── config/            # Configuration files
│   │   ├── controllers/       # Request handlers
│   │   ├── models/            # Database models
│   │   ├── routes/            # API routes
│   │   ├── services/          # Business logic
│   │   ├── middleware/        # Express middleware
│   │   ├── utils/             # Helper utilities
│   │   ├── validators/        # Request validation
│   │   └── database/          # Migrations & seeders
│   └── server.js
│
├── frontend/                   # Next.js + Tailwind
│   ├── src/
│   │   ├── app/               # Next.js App Router pages
│   │   ├── components/        # React components
│   │   ├── context/           # React Context providers
│   │   ├── services/          # API client
│   │   └── lib/               # Utilities
│   └── package.json
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 15+

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Configure database in .env
npm run migrate    # Create tables
npm run seed       # Add sample data
npm run dev        # Start server (port 5000)
```

### Frontend Setup

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev        # Start dev server (port 3000)
```

## 👥 User Roles

| Role | Permissions |
|------|-------------|
| **Founder** | Full access: manage projects, tasks, employees, announcements |
| **Employee** | Limited: view assigned tasks, update status, read announcements |

## 📦 Feature Modules

- **Dashboard** - Role-specific overview with stats and quick actions
- **Projects** - Create, assign, and track project status
- **Tasks** - Task management with priority and deadline tracking
- **Employees** - Employee directory and profiles (founder only)
- **Announcements** - Company-wide communication
- **Company** - About, policies, and internal documents

## 🔌 API Endpoints

| Module | Endpoints |
|--------|-----------|
| Dashboard | `GET /api/dashboard/founder`, `GET /api/dashboard/employee` |
| Projects | CRUD at `/api/projects` |
| Tasks | CRUD at `/api/tasks`, `PATCH /api/tasks/:id/status` |
| Employees | CRUD at `/api/employees` |
| Announcements | CRUD at `/api/announcements` |
| Company | `GET /api/company`, `/policies`, `/documents` |

## 🗄️ Database Schema

5 tables: `employees`, `projects`, `tasks`, `announcements`, `company_info`

See `backend/src/database/schema.sql` for full schema.

## 🔮 Future Enhancements

- [ ] JWT Authentication
- [ ] Role-Based Access Control (RBAC)
- [ ] Real-time notifications (WebSocket)
- [ ] File attachments
- [ ] Activity audit logging

## 📝 License

Proprietary - Cerletic Automation
