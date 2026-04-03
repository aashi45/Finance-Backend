
# Finance Dashboard Backend (Production Ready)

## Features
- JWT Authentication
- Role-Based Access Control
- Financial Records CRUD
- Dashboard Analytics
- Pagination & Filtering
- Soft Delete
- Security (Helmet, Rate Limit)

## Setup
npm install
npx prisma migrate dev --name init
npm run dev

## API
POST /auth/register
POST /auth/login
GET /records
POST /records
GET /dashboard/summary

## Roles
Viewer, Analyst, Admin
