## Role Based Access Control

Implemented admin and user roles with protection on both server and client.

### Roles

- `admin` — Can access admin-protected routes
- `user` — Can access normal user routes but cannot access admin-only routes

### Server-Side Protection

JWT authentication verifies the logged-in user.

Admin routes use role-based middleware:

- Authentication required
- Admin role required
- Unauthorized users receive `401`
- Authenticated non-admin users receive `403`

### Client-Side Protection

The React frontend checks the stored authentication token and user role.

- Admin users can access the Admin page
- Normal users see an Access Denied message
- Admin navigation is displayed only for admin users

### Admin Route

```text
GET /api/auth/admin