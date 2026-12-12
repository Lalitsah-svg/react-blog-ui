# Briefly – React Blog Application

A modern, responsive blog application built with React and Vite. The frontend communicates with a Node.js and Express REST API to display and manage blog content.

## Live Demo

- **Frontend:** https://react-blog-ui-wine.vercel.app/
- **Backend API:** https://node-express-rest-api-mjjz.onrender.com/
- **GitHub Repository:** https://github.com/Lalitsah-svg/react-blog-ui

## Features

### Blog Interface
- Responsive homepage with a hero section.
- Blog cards and featured article section.
- Individual blog detail pages.
- About page and navigation.
- Reusable Navbar, Footer, and BlogCard components.

### API Integration
- Fetch blog posts from the backend REST API.
- Create new blog posts.
- Dynamic API URL configuration using environment variables.
- Loading, error, success, and empty states.

### Search and Pagination
- Backend-powered blog search.
- Server-side pagination.
- Five posts per page by default.
- Previous and Next navigation.
- Clear search functionality.
- Client-side category filtering.

### Role-Based Access Control
- Admin and user roles.
- Admin page checks the stored authentication token and role.
- Admin navigation is displayed only when the stored role is `admin`.
- Users without admin access see an Access Denied message.
- Backend authentication and authorization are handled separately by the REST API.

### Blog Detail Interface
- Dynamic article details using the post ID.
- Edit and delete controls.
- Form validation and operation feedback.

> **Note:** The frontend contains edit and delete requests, but the currently documented backend post routes expose only `GET /api/posts` and `POST /api/posts`. The edit and delete operations require corresponding backend routes before they can work successfully.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | User interface |
| Vite | Development server and build tool |
| React Router | Client-side navigation |
| JavaScript | Application logic |
| CSS3 | Styling and responsive layouts |
| Fetch API | Backend communication |
| Oxlint | Code linting |

## Project Structure

```text
react-blog-ui/
│
├── public/
│
├── src/
│   ├── assets/
│   │   └── hero.png
│   │
│   ├── components/
│   │   ├── BlogCard.jsx
│   │   ├── Footer.jsx
│   │   └── Navbar.jsx
│   │
│   ├── data/
│   │   └── blogs.js
│   │
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── BlogDetail.jsx
│   │   └── Home.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Application Architecture

```mermaid
flowchart TD
    A[User / Browser] --> B[React Application]
    B --> C[React Router]
    C --> D[Home Page]
    C --> E[Blog Detail Page]
    C --> F[About Page]
    C --> G[Admin Page]
    D --> H[Fetch API]
    E --> H
    H --> I[Express REST API]
    I --> J[PostgreSQL Database]
    G --> K[Stored Role Check]
    I --> L[JWT Authentication]
```

## Installation and Setup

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

For production, configure the environment variable in the Vercel project settings:

```env
VITE_API_URL=https://node-express-rest-api-mjjz.onrender.com
```

The value should be the backend base URL without `/api`.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run Oxlint checks |

## API Integration

The frontend uses the following backend base URL:

```javascript
const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api/posts`;
```

### Post API Requests

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/posts` | Fetch posts |
| POST | `/api/posts` | Create a post |

### Search and Pagination

Example request:

```text
GET /api/posts?page=1&limit=5&search=React
```

The backend returns post data and pagination information.

### Authentication API

The connected backend provides:

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Register user |
| POST | `/api/auth/login` | Authenticate user |
| GET | `/api/auth/profile` | Get authenticated profile |
| GET | `/api/auth/admin` | Admin-only endpoint |

Protected backend endpoints require a valid JWT token.

## Deployment

The frontend is deployed using Vercel.

General deployment steps:

1. Push the project to GitHub.
2. Import the GitHub repository into Vercel.
3. Configure the `VITE_API_URL` environment variable.
4. Use `npm run build` as the build command.
5. Deploy the application.

## Screenshots

Add actual screenshots of the application in the following folder:

```text
docs/
└── screenshots/
    ├── homepage.png
    ├── blog-list.png
    ├── blog-detail.png
    ├── admin-dashboard.png
    └── mobile-view.png
```

These are suggested screenshot filenames. Add the corresponding image files before linking them below.


## Screenshots

### Homepage
![Homepage](docs/screenshots/homepage.jpeg)

### Blog Listing
![Blog Listing](docs/screenshots/blog-list.jpeg)

### Blog Detail
![Blog Detail](docs/screenshots/blog-detail.jpeg)

### Admin Dashboard
![Admin Dashboard](docs/screenshots/admin-dashboard.jpeg)

### Mobile View
![Mobile View](docs/screenshots/mobile-view.jpeg)

## Learning Outcomes

- Building reusable React components.
- Implementing client-side routing.
- Integrating a frontend with a REST API.
- Managing application state with React Hooks.
- Implementing search and pagination.
- Working with JWT-based authentication concepts and role checks.
- Configuring environment variables.
- Building and deploying a production React application.

## Author

**Lalit Kumar**

GitHub: https://github.com/Lalitsah-svg

---

Developed as part of the SDM Technology Internship.