# Briefly – Full Stack Blogging Platform

Briefly is a modern, responsive blogging platform built with React and Vite. It connects to a Node.js and Express REST API backed by Supabase to support user authentication, blog management, and role-based access control.

## Live Demo

- **Frontend:** https://react-blog-ui-wine.vercel.app/
- **Backend API:** https://node-express-rest-api-mjjz.onrender.com/
- **Frontend GitHub:** https://github.com/Lalitsah-svg/react-blog-ui
- **Backend GitHub:** https://github.com/Lalitsah-svg/node-express-rest-api

## Features

### 1. User Authentication
- User registration and login.
- JWT-based authentication.
- Authenticated user profile.
- Logout functionality.
- Protected application features.

### 2. Role-Based Access Control
- Admin and regular user roles.
- Admin-only dashboard access.
- Backend authorization checks.
- Post ownership verification.
- Users can manage their own posts; admins can manage posts according to their role.

### 3. Blog Management (CRUD)
- Create new blog posts.
- View all published posts.
- View individual blog details.
- Edit existing posts.
- Delete posts.
- Ownership-based edit and delete permissions.

### 4. Blog Interface
- Responsive homepage with a hero section.
- Featured blog content and blog cards.
- Individual blog detail pages.
- About page and navigation.
- Reusable Navbar, Footer, and BlogCard components.

### 5. Search and Pagination
- Backend-powered blog search.
- Server-side pagination.
- Five posts per page by default.
- Previous and Next navigation.
- Clear search functionality.
- Category filtering.

### 6. API Integration
- Frontend communicates with the backend REST API.
- Loading, error, success, and empty states.
- Dynamic API URL configuration using environment variables.
- Protected API requests using JWT authorization.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Frontend user interface |
| Vite | Development server and build tool |
| React Router | Client-side navigation |
| JavaScript | Application logic |
| CSS3 | Responsive styling |
| Node.js | Backend runtime |
| Express.js | REST API |
| Supabase / PostgreSQL | Database and storage |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Fetch API | Frontend-backend communication |
| Jest and Supertest | Backend testing |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## Project Architecture

```mermaid
flowchart TD
    A[User / Browser] --> B[React Frontend]
    B --> C[React Router]
    C --> D[Home Page]
    C --> E[Blog Detail]
    C --> F[Login / Signup]
    C --> G[Admin Dashboard]

    D --> H[Fetch API]
    E --> H
    F --> H
    G --> H

    H --> I[Express REST API]
    I --> J[JWT Authentication]
    J --> K[Role and Ownership Authorization]
    K --> L[Post Controllers]
    L --> M[PostgreSQL Database]

    L --> N[Supabase Storage]
```

## Application Routes

| Route | Description |
|---|---|
| `/` | Homepage and blog listing |
| `/blog/:id` | Individual blog details |
| `/about` | About page |
| `/login` | User login |
| `/signup` | User registration |
| `/admin` | Admin dashboard |

## Installation and Setup

### Prerequisites

- Node.js and npm
- Git
- Supabase project and configured backend
- Code editor such as Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/Lalitsah-svg/react-blog-ui.git
```

### 2. Navigate to the Project

```bash
cd react-blog-ui
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
VITE_API_URL=http://localhost:3000
```

For production, configure the following variable in Vercel:

```env
VITE_API_URL=https://node-express-rest-api-mjjz.onrender.com
```

The API URL should be the backend base URL without `/api`.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

**Note:** The backend must also be running and correctly configured for authentication and API-powered features to work locally.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run Oxlint checks |

## Backend API Documentation

The frontend communicates with the Express backend using the following endpoints.

### Authentication Endpoints

Base path: `/api/auth`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/signup` | Register a new user | Public |
| POST | `/api/auth/login` | Authenticate user | Public |
| GET | `/api/auth/profile` | Get authenticated profile | Authenticated |
| GET | `/api/auth/admin` | Verify admin access | Admin |

### Blog Post Endpoints

Base path: `/api/posts`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/posts` | Retrieve blog posts | Public |
| GET | `/api/posts/:id` | Retrieve a specific post | Public |
| POST | `/api/posts` | Create a blog post | Authenticated |
| PUT | `/api/posts/:id` | Update a blog post | Owner / Admin |
| DELETE | `/api/posts/:id` | Delete a blog post | Owner / Admin |

### Search and Pagination Example

```http
GET /api/posts?page=1&limit=5&search=React
```

- `page`: Page number.
- `limit`: Number of posts per page.
- `search`: Search term.

### Authentication

Protected endpoints require a valid JWT token in the request header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

The backend verifies authentication and checks user permissions before allowing protected operations.

### API Error Handling

The API uses appropriate HTTP status codes, including:

- `200` – Successful request.
- `201` – Resource created.
- `400` – Invalid request.
- `401` – Authentication required or invalid.
- `403` – Permission denied.
- `404` – Resource not found.
- `500` – Internal server error.

## Screenshots

### Homepage

![Briefly Homepage](docs/screenshots/homepage.jpeg)

### Blog Listing

![Blog Listing](docs/screenshots/blog-list.jpeg)

### Blog Details

![Blog Details](docs/screenshots/blog-detail.jpeg)

### Admin Dashboard

![Admin Dashboard](docs/screenshots/admin-dashboard.jpeg)

### Mobile View

![Mobile View](docs/screenshots/mobile-view.jpeg)

## Testing and Verification

The application was manually tested for the main user workflows:

- User registration and login.
- Authenticated post creation.
- Post editing and deletion.
- User logout.
- Admin dashboard access.
- Post ownership restrictions.

The backend automated test suite passed **13 out of 13 tests** in the reported test run.

## Deployment

### Frontend – Vercel

1. Push the frontend repository to GitHub.
2. Import the repository into Vercel.
3. Configure `VITE_API_URL`.
4. Set the build command to `npm run build`.
5. Deploy the application.

### Backend – Render

The backend is deployed on Render and connects to Supabase for database and storage services.

Production environment variables and database configuration must be set in the backend hosting environment.

## Learning Outcomes

Through this project, I learned:

- Building reusable React components.
- Implementing client-side routing.
- Connecting frontend applications to REST APIs.
- Implementing JWT-based authentication.
- Understanding role-based authorization.
- Performing CRUD operations.
- Managing database operations using Supabase.
- Implementing search and pagination.
- Handling loading, error, and success states.
- Testing APIs and application workflows.
- Deploying full-stack applications.

## Author

**Lalit Kumar**

GitHub: https://github.com/Lalitsah-svg

---

Developed as part of the **SDM Technology Internship**.