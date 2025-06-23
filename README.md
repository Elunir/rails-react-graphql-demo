# Rails + React + GraphQL Demo

A full-featured demo project showcasing a modern stack:
- **Rails 8** backend with PostgreSQL
- **GraphQL API** (graphql-ruby)
- **Devise** authentication with JWT
- **PaperTrail** auditing
- **Active Storage** file uploads (KYC documents)
- **React (Vite) + Apollo Client** frontend
- **Full CRUD** for Company, Stakeholder, OptionGrant, VestingEvent, KycDocument

---

## Features
- User registration/login (JWT, Devise)
- GraphQL API with queries and mutations for all models
- PaperTrail auditing for key models
- File upload and download for KYC documents
- React frontend with Apollo Client, full CRUD UI
- Relationships: company → stakeholders → option grants → vesting events
- CORS, CSRF, and API security configured

---

## Setup

### Backend (Rails)
1. **Install dependencies:**
   ```sh
   bundle install
   ```
2. **Setup database:**
   ```sh
   rails db:setup
   rails db:migrate
   rails db:seed
   rails active_storage:install
   rails db:migrate
   ```
3. **Start Rails server:**
   ```sh
   bin/rails server
   ```
4. **(Optional) Configure Active Storage for production** (e.g., S3)

### Frontend (React)
1. **Install dependencies:**
   ```sh
   cd frontend
   npm install
   ```
2. **Start Vite dev server:**
   ```sh
   npm run dev
   ```
3. Open [http://localhost:5173](http://localhost:5173)

---

## Usage
- Register/login via API (see custom Devise controllers)
- Use the React dashboard for full CRUD on all models
- Upload/download files for KYC documents
- All relationships are visible and editable in the UI

---

## Deployment Notes
- Run all migrations and `rails active_storage:install` in production
- Set up storage service for Active Storage (local, S3, etc.)
- Set environment variables for database, JWT, etc.
- Serve frontend (Vite build) or deploy separately

---

## Checklist
See `checklist.md` for a detailed breakdown of features and progress.

---

## Credits
Built as a rapid demo to showcase full-stack Rails + React + GraphQL development, including file upload and modern best practices.
