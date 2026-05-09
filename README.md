# RateHub - Full Stack Store Rating Platform

## Overview
RateHub is a full-stack web application that allows users to submit ratings for registered stores. It features a role-based access system for Normal Users, Store Owners, and System Administrators, built with React, Node.js, Express, and MySQL.

## Project Structure
- `client/`: React frontend using Vite and Tailwind CSS.
- `server/`: Node.js backend using Express and Sequelize ORM.

## Tech Stack
**Frontend:**
- React.js + Vite
- Tailwind CSS
- React Router DOM
- Axios

**Backend:**
- Node.js & Express.js
- Sequelize (MySQL ORM)
- JWT (Authentication)
- bcrypt (Password hashing)

## Setup Instructions

### Database Setup
1. Ensure MySQL is installed and running on your system.
2. Create a database named `ratehub_db`:
   ```sql
   CREATE DATABASE ratehub_db;
   ```

### Backend Setup
1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your `.env` file based on `.env.example`:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=ratehub_db
   DB_USER=root
   DB_PASSWORD=yourpassword
   JWT_SECRET=supersecretjwtkey123
   ```
4. Start the backend server (This will automatically sync and create tables via Sequelize):
   ```bash
   npm start
   ```

### Admin Account Setup
To test the System Administrator functionalities, you need an admin account. Run the following command inside the `server` directory to auto-generate one:
```bash
node createAdmin.js
```
**Admin Credentials:**
The credentials for the generated admin account will match the `ADMIN_EMAIL` and `ADMIN_PASSWORD` that you have set in your `server/.env` file.

### Frontend Setup
1. Navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your `.env` file:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```

## Deployment Steps
1. **Backend**: Host the Express app on Heroku, Render, or any Node.js hosting platform. Provide the required `.env` variables in the deployment dashboard.
2. **Database**: Use a managed MySQL database provider like Aiven, AWS RDS, or ClearDB. Update the `DB_*` environment variables on your backend hosting accordingly.
3. **Frontend**: Build the React application using `npm run build` inside the `client` folder. Deploy the resulting `dist/` folder to Vercel, Netlify, or GitHub Pages. Make sure to configure the correct `VITE_API_URL` pointing to your hosted backend.

## Roles & Features
- **Admin**: Manage stores and users, view dashboard stats.
- **Normal User**: Browse stores, submit ratings (1-5), search stores.
- **Store Owner**: View their store's average rating and a list of users who rated their store.
