# Local PostgreSQL Migration Guide

## Migration Complete! ✅

Your application has been migrated from Supabase to local PostgreSQL.

## Prerequisites

1. **PostgreSQL** - Install if not already installed:
   ```bash
   brew install postgresql@16
   brew services start postgresql@16
   ```

## Setup Instructions

### 1. Create the Database

```bash
createdb therapist_peer_lab
```

If you need to set a password for postgres user:
```bash
psql postgres
\password postgres
# Enter your password
\q
```

### 2. Update Environment Variables

The `.env` file has been updated with local database configuration. Update the password if needed:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=therapist_peer_lab
DB_USER=postgres
DB_PASSWORD=postgres  # Change this if you set a different password
```

### 3. Initialize the Database Schema

Run this command to create all tables:

```bash
npm run init:db
```

This will create:
- `users` table (for authentication)
- `profiles` table (user profiles)
- `user_roles` table (admin/user roles)
- `appointments` table (booking data)
- `working_hours` table (availability)
- `session_settings` table (configuration)

### 4. Start the Application

Run both frontend and backend together:

```bash
npm run dev:all
```

Or run them separately:

**Terminal 1 - Backend:**
```bash
npm run dev:server
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

## Creating an Admin User

### Option 1: Direct SQL (Easiest)

1. Sign up for an account through the UI first
2. Get your user ID from the database:
   ```bash
   psql therapist_peer_lab -c "SELECT id, email FROM users;"
   ```

3. Grant admin role:
   ```bash
   psql therapist_peer_lab -c "INSERT INTO user_roles (user_id, role) VALUES ('your-user-id-here', 'admin');"
   ```

### Option 2: Using psql Interactive Shell

```bash
psql therapist_peer_lab

-- View all users
SELECT id, email FROM users;

-- Grant admin to a user (replace the UUID)
INSERT INTO user_roles (user_id, role) 
VALUES ('paste-user-id-here', 'admin');

-- Check admin users
SELECT u.email, ur.role 
FROM users u 
JOIN user_roles ur ON u.id = ur.user_id 
WHERE ur.role = 'admin';

\q
```

## API Endpoints

The backend server runs on `http://localhost:3001` and provides:

- `POST /auth/signup` - Create new account
- `POST /auth/signin` - Login
- `GET /auth/user` - Get current user
- `GET /auth/is-admin` - Check admin status
- `GET /appointments` - Get all appointments
- `POST /appointments` - Create appointment
- `PATCH /appointments/:id` - Update appointment (admin)

## Troubleshooting

### Database Connection Issues

Check if PostgreSQL is running:
```bash
brew services list
```

If not running:
```bash
brew services start postgresql@16
```

### Port Already in Use

If port 3001 is already in use, update `.env`:
```env
PORT=3002  # Or any available port
```

And update frontend `.env`:
```env
VITE_API_URL=http://localhost:3002
```

### Database Already Exists Error

If you need to reset the database:
```bash
dropdb therapist_peer_lab
createdb therapist_peer_lab
npm run init:db
```

## What Changed

1. **Removed Supabase** - Now using local PostgreSQL
2. **Added Express Backend** - `server/server.js` handles API requests
3. **Custom Auth** - JWT-based authentication with bcrypt
4. **Database Client** - Custom client that mimics Supabase API
5. **No Cloud Dependencies** - Everything runs locally

## Production Deployment

For production, you'll need to:
1. Set up PostgreSQL on your production server
2. Update `.env` with production database credentials
3. Change `JWT_SECRET` to a secure random string
4. Set up HTTPS
5. Configure proper CORS settings
6. Add rate limiting and security middleware

## Benefits of Local Setup

✅ Full control over your data  
✅ No third-party dependencies  
✅ Faster development (no network latency)  
✅ No API rate limits  
✅ Free to use  
✅ Easy to backup and restore  

## Need Help?

If you encounter issues, check:
1. PostgreSQL is running
2. Database exists
3. .env file has correct credentials
4. Both frontend and backend servers are running
