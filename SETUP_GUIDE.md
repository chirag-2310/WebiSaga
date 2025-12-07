# WebiSaga Setup Guide

## ⚠️ Important: Node.js Version Requirement

**Your current Node.js version: v16.16.0**  
**Required Node.js version: v18.0.0 or higher**

The application requires Node.js 18+ to run. You'll need to upgrade Node.js before running the application.

### How to Upgrade Node.js:

1. **Download Node.js 18+ or 20+ LTS:**
   - Visit: https://nodejs.org/
   - Download the LTS version (recommended: v20.x or v22.x)
   - Install it (this will replace your current version)

2. **Verify installation:**
   ```powershell
   node --version
   ```
   Should show v18.x, v20.x, or v22.x

3. **Reinstall dependencies:**
   ```powershell
   npm install
   ```

---

## 🗄️ Database Requirements

### **Answer: Database is NOT required for basic functionality**

The application currently uses **in-memory storage** (`MemStorage`), which means:
- ✅ You can run the app **without a database**
- ✅ The app will work for development and testing
- ⚠️ Data will be **lost when the server restarts** (not persistent)

### When you DO need a database:

- **For production deployment** (like on Render)
- **For persistent data storage** (user accounts, saved data, etc.)
- **For production-ready applications**

---

## 🚀 Running the Application Locally

### Prerequisites:
1. ✅ Node.js 18+ installed
2. ✅ Dependencies installed (`npm install`)

### Steps:

1. **Install dependencies** (if not already done):
   ```powershell
   npm install
   ```

2. **Run the development server:**
   ```powershell
   npm run dev
   ```

3. **Access the application:**
   - Open your browser
   - Go to: **http://localhost:5000**

The application will serve both the frontend (React) and backend (Express API) on port 5000.

---

## 🌐 Getting PostgreSQL Database Link for Render

### Step 1: Create PostgreSQL Database on Render

1. **Log in to Render:**
   - Go to: https://dashboard.render.com
   - Sign in or create an account

2. **Create a new PostgreSQL database:**
   - Click **"New +"** button (top right)
   - Select **"PostgreSQL"**

3. **Configure the database:**
   - **Name**: `webisaga-db` (or any name you prefer)
   - **Database**: `webisaga` (or any database name)
   - **User**: `webisaga` (or any username)
   - **Region**: Choose the closest region to you
   - **PostgreSQL Version**: Latest (recommended)
   - **Plan**: 
     - **Free**: For development/testing (spins down after inactivity)
     - **Starter ($7/month)**: For production (always on)

4. **Click "Create Database"**

### Step 2: Get the Database Connection String

After the database is created, you'll see the database dashboard with connection details:

#### **Internal Database URL** (for Render services):
- **Use this** if your web service is also on Render
- Format: `postgresql://user:password@hostname:5432/database_name`
- This is the **Internal Database URL** shown in the database dashboard
- **Best for**: Production deployment on Render

#### **External Database URL** (for local development):
- **Use this** to connect from your local machine
- Format: `postgresql://user:password@hostname:5432/database_name?sslmode=require`
- Look for **"External Database URL"** in the database dashboard
- **Best for**: Local development and testing

### Step 3: Using the Database

#### For Local Development:

1. **Create a `.env` file** in the project root:
   ```env
   DATABASE_URL=postgresql://user:password@hostname:5432/database_name?sslmode=require
   PORT=5000
   NODE_ENV=development
   ```

2. **Push the database schema:**
   ```powershell
   npm run db:push
   ```

#### For Render Deployment:

1. **In your Web Service settings**, add environment variable:
   - **Key**: `DATABASE_URL`
   - **Value**: The **Internal Database URL** from your PostgreSQL service

2. **The database will be automatically connected** when your service starts

---

## 📋 Quick Reference

| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm run dev` | Run development server |
| `npm run build` | Build for production |
| `npm start` | Run production server |
| `npm run db:push` | Push database schema (requires DATABASE_URL) |

---

## 🔧 Troubleshooting

### Issue: "Node.js version too old"
- **Solution**: Upgrade to Node.js 18+ from https://nodejs.org/

### Issue: "DATABASE_URL not found"
- **Solution**: Only needed if you want to use a database. For basic functionality, you don't need it.

### Issue: Port 5000 already in use
- **Solution**: Change the PORT in your `.env` file or stop the process using port 5000

---

## 📝 Summary

1. **Upgrade Node.js to v18+** (currently you have v16.16.0)
2. **Database is optional** - app works without it using in-memory storage
3. **For Render**: Create PostgreSQL database → Get Internal Database URL → Add as `DATABASE_URL` environment variable
4. **Run locally**: `npm run dev` → http://localhost:5000


