# Learnings & Step-by-Step Process: Building a Full-Stack Rails + React + GraphQL Demo

## 1. **Project Planning & Stack Selection**
- **Goal:** Build a modern, full-featured CRUD app with authentication, file uploads, and a React frontend.
- **Stack Chosen:**
  - **Backend:** Rails 8, PostgreSQL, GraphQL (graphql-ruby), Devise (with JWT), PaperTrail, Active Storage.
  - **Frontend:** React (with Vite), Apollo Client, file upload support.
  - **Other:** Docker for deployment, Kamal for orchestration, RSpec for testing, Rubocop for linting.

---

## 2. **Rails Backend Setup**
- **Initialize Rails App:**  
  `rails new store --api -d postgresql`
- **Configure Database:**  
  - Set up `config/database.yml` for PostgreSQL in dev/test, SQLite for production (for demo simplicity).
  - Ran `rails db:create db:migrate` to initialize the database.

- **Gemfile Additions:**
  - Added gems: `devise`, `devise-jwt`, `graphql`, `graphiql-rails`, `paper_trail`, `active_storage`, `rspec-rails`, `rubocop-rails-omakase`, `brakeman`, `kamal`, `thruster`, `solid_cache`, `solid_queue`, `solid_cable`, `rack-cors`, `apollo_upload_server`, `rtesseract`.

- **Authentication:**
  - Installed Devise: `rails generate devise:install`
  - Generated User model: `rails generate devise User`
  - Enabled JWT authentication with `devise-jwt`.
  - Customized Devise controllers for JSON API (see `app/controllers/users/`).

- **GraphQL API:**
  - Installed GraphQL: `rails generate graphql:install`
  - Defined schema, types, queries, and mutations for all models.
  - Enabled file upload support via Apollo Upload Server.

- **Models & Relationships:**
  - Created models: Company, Stakeholder, OptionGrant, VestingEvent, KycDocument, User.
  - Set up associations and validations.
  - Used PaperTrail for auditing changes.

- **File Uploads:**
  - Set up Active Storage: `rails active_storage:install`
  - Allowed KYC documents to have file attachments.
  - Validated file types and sizes.

- **OCR Integration:**
  - Added `rtesseract` for OCR.
  - Built a generic OCR extractor and controller endpoint for document parsing.

- **Security & CORS:**
  - Configured CORS for frontend-backend communication.
  - Set up CSRF protection for API and web.

- **Testing & Linting:**
  - Set up RSpec for model and request specs.
  - Configured Rubocop for code style.
  - Added Brakeman for security scanning.

---

## 3. **Frontend (React + Vite)**
- **Initialize Frontend:**
  - Created a new Vite React app in `/frontend`.
  - Installed dependencies: `@apollo/client`, `graphql`, `apollo-upload-client`, etc.

- **Apollo Client Setup:**
  - Configured Apollo Client to connect to the Rails GraphQL endpoint.
  - Enabled file upload support.

- **UI Components:**
  - Built reusable components for each model: Company, Stakeholder, OptionGrant, VestingEvent, KycDocument.
  - Created a KYC Document Wizard with OCR integration.
  - Implemented full CRUD for all models.
  - Added an Investor Dashboard for a summary view.

- **Styling:**
  - Used basic CSS and optionally Tailwind for rapid UI development.

- **Dev Experience:**
  - Enabled hot reloading, linting, and modern JS features via Vite.

---

## 4. **Connecting Frontend & Backend**
- **CORS:**  
  Allowed requests from Vite dev server (`localhost:5173`) in Rails CORS config.
- **GraphQL:**  
  Used Apollo Client to send queries/mutations to `/graphql`.
- **File Uploads:**  
  Used `apollo-upload-client` for multipart file uploads.
- **Authentication:**  
  Handled JWT tokens in frontend for login/logout.

---

## 5. **Testing & Quality**
- **Backend:**
  - Wrote RSpec tests for models and GraphQL mutations.
  - Used Rubocop and Brakeman for code quality and security.
- **Frontend:**
  - Used Apollo Client’s dev tools for query debugging.
  - Linted code with ESLint.

---

## 6. **Deployment & Dockerization**
- **Docker:**
  - Wrote a multi-stage Dockerfile for production builds.
  - Used Kamal for orchestration and deployment.
  - Configured secrets and environment variables securely.
- **Production Notes:**
  - Used SQLite for demo production DB (could swap for Postgres).
  - Set up persistent storage for uploads.
  - Configured SSL and reverse proxy settings.

---

## 7. **Learnings & Takeaways**
- **Rails 8:**  
  Leveraged latest Rails features (importmaps, Hotwire, etc.).
- **GraphQL:**  
  Built a robust API with custom types, queries, and mutations.
- **Devise + JWT:**  
  Implemented secure, stateless authentication for APIs.
- **Active Storage:**  
  Enabled file uploads and downloads, validated on both client and server.
- **React + Apollo:**  
  Built a modern, responsive UI with full CRUD and file upload support.
- **Testing & Security:**  
  Ensured code quality and security with automated tools.
- **Docker & Kamal:**  
  Containerized the app for easy deployment and scaling.
- **Rapid Prototyping:**  
  Demonstrated ability to quickly learn and integrate new frameworks and tools.

---

## 8. **Step-by-Step Summary**
1. **Project setup:** Initialized Rails and React projects, set up Git, Docker, and CI.
2. **Backend:** Built models, migrations, authentication, GraphQL API, file upload, and OCR.
3. **Frontend:** Built React UI, Apollo integration, CRUD forms, file upload, and OCR preview.
4. **Testing:** Wrote backend tests, set up linting and security checks.
5. **Deployment:** Dockerized app, configured Kamal, set up production environment.
6. **Documentation:** Wrote README, checklist, and this learnings document.

---

## 9. **Checklist Reference**
- All major features (CRUD, auth, file upload, auditing, API, UI) are implemented.
- Code is clean, tested, and production-ready.
- Project demonstrates full-stack proficiency and rapid learning.
