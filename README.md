## Project Setup Instructions

### Install dependencies

```bash
pnpm install
pnpm dev:backend
pnpm dev:frontend
```

## Docker environment ( database)

pnpm db:dev:up

## Tech Stack

### Backend

- **NestJS**
- **Prisma**
- **PostgreSQL**

### Frontend

- **Next.js (React)**
- **Material UI (MUI)**
- **Tailwind CSS**

## Authentication API Documentation

### **Sign Up**

- **URL:** `/api/auth/signup`
- **Method:** `POST`
- **Access:** Public
- **Body Parameters:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "ADMIN"
  }
  ```

### **Sign In**

- **URL:** `/api/auth/signin`
- **Method:** `POST`
- **Access:** Public
- **Body Parameters:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

## Admin API Documentation

### **Create Survey**

- **URL:** `/api/surveys/admin`
- **Method:** `POST`
- **Access:** Admin
- **Body Parameters:**
  ```json
  {
    "title": "Employee Feedback",
    "description": "Quarterly feedback survey"
  }
  ```

### **Update Survey**

- **URL:** `/api/surveys/admin/:id`
- **Method:** `PATCH`
- **Access:** Admin
- **Body Parameters:**
  ```json
  {
    "title": "Updated Survey Title",
    "description": "Updated description"
  }
  ```

### **Get All Surveys**

- **URL:** `/api/surveys/admin`
- **Method:** `GET`
- **Access:** Admin
- **Query Parameters:**
  page (optional, default 1)
  limit (optional, default 10)

### **Add Field to Survey**

- **URL:** `/api/surveys/admin/:surveyId/fields`
- **Method:** `POST`
- **Access:** Admin
- **Body Parameters:**
  ```json
  {
    "label": "Satisfaction Level",
    "type": "SELECT",
    "isRequired": true,
    "options": ["Excellent", "Good", "Average", "Poor"]
  }
  ```

### **Update Field**

- **URL:** `/api/surveys/admin/fields/:fieldId`
- **Method:** `PATCH`
- **Access:** Admin
- **Body Parameters:**
  Same as Add Field

### **Delete Field**

- **URL:** `/api/surveys/admin/fields/:fieldId`
- **Method:** `DELETE`
- **Access:** Admin

### **Get Survey Submissions**

- **URL:** `/api/surveys/admin/:surveyId/submissions`
- **Method:** `GET`
- **Access:** Admin
- **Query Parameters:**
  page (optional)
  limit (optional)

## Officer API Documentation

### **Get Available Surveys**

- **URL:** `/api/surveys`
- **Method:** `GET`
- **Access:** Officer
- **Query Parameters:**
  - `page` (optional, default 1)
  - `limit` (optional, default 10)

### **Submit Survey**

- **URL:** `/api/surveys/:surveyId/submit`
- **Method:** `POST`
- **Access:** Officer
- **Body Parameters:**
  ```json
  {
    "answers": [
      { "fieldId": 1, "value": "Good" },
      { "fieldId": 2, "value": "Yes" }
    ]
  }
  ```

### **Get Single Survey**

- **URL:** `/api/surveys/:id`
- **Method:** `GET`
- **Access:** Officer

## Design Decisions

### Database

- **PostgreSQL** is used for relational data management.
- **Prisma ORM** ensures type-safe database access and simplifies queries.
- Dynamic survey fields and submissions are modeled using normalized tables: `Survey`, `SurveyField`, `FieldOption`, `SurveySubmission`, and `SubmissionAnswer`.
- Role-based indexing on `User.role` and timestamps ensures efficient queries.

### Backend

- **NestJS** is used for a modular, scalable, and maintainable server-side architecture.
- **JWT authentication** with role-based access control (Admin / Officer).
- **Service-layer separation** ensures clean business logic and database operations.
- Logging implemented with **Winston** for monitoring actions and errors.

### Frontend

- **Next.js 14 (App Router)** provides server-side rendering and optimized routing.
- **Material UI + Tailwind CSS** for a consistent, responsive, and easy-to-maintain UI.
- Components structured as **primitive (`ui`)** and **shared/common**, with page-specific `_components` for modularity.
- Custom hooks (`useAuth`, `usePagination`) for reusable logic across pages.

## Assumptions & Limitations

### Assumptions

- Each user has a single role: `ADMIN` or `OFFICER`.
- Admins are responsible for creating surveys and managing fields.
- Officers can only view available surveys and submit responses.
- Survey fields are limited to `TEXT`, `CHECKBOX`, `RADIO`, and `SELECT` types.
- Required fields must be answered before submission.

### Limitations

- No file upload support in survey fields.
- No real-time updates or notifications for new surveys.
- Frontend UI is basic; focus is on usability rather than advanced styling.
- JWT tokens expire after 45 minutes; no refresh token mechanism implemented.
- Pagination is simple and does not support filtering or sorting beyond basic page/limit.

## Project Overview

A full-stack web application for managing dynamic surveys.  
**Note:** Frontend UI is partially implemented; some features may not be fully functional yet.
