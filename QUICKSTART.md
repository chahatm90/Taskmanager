# 🚀 Quick Start Guide

## Prerequisites Check

Before starting, make sure you have:
- ✅ Docker Desktop installed and running
- ✅ At least 4GB of free RAM
- ✅ Ports 3000, 5000, and 3306 available

## Step-by-Step Instructions

### 1️⃣ Download and Extract Files

Make sure you have all files in this structure:
```
microservices-app/
├── docker-compose.yml
├── init.sql
├── README.md
├── QUICKSTART.md
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
└── frontend/
    ├── Dockerfile
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── App.css
        ├── App.js
        └── index.js
```

### 2️⃣ Open Terminal

**Windows:**
- Open Command Prompt or PowerShell
- Navigate to project folder: `cd path\to\microservices-app`

**Mac/Linux:**
- Open Terminal
- Navigate to project folder: `cd path/to/microservices-app`

### 3️⃣ Verify Docker is Running

```bash
docker --version
```

You should see something like: `Docker version 24.0.x`

If not, start Docker Desktop first!

### 4️⃣ Build and Start Application

Run this single command:

```bash
docker-compose up --build
```

**What happens now:**
1. Docker downloads base images (Node.js, MySQL) - **first time only**
2. Builds frontend container
3. Builds backend container
4. Starts MySQL database
5. Initializes database with sample data
6. Starts all services

**Expected output:**
```
✅ task-database  | Database initialized successfully!
✅ task-backend   | Backend server running on port 5000
✅ task-backend   | Database connected successfully!
✅ task-frontend  | Compiled successfully!
```

⏱️ **Wait time:** 2-5 minutes on first run, 30 seconds on subsequent runs

### 5️⃣ Access the Application

Open your browser and go to:
- **Frontend UI**: http://localhost:3000
- **Backend API**: http://localhost:5000/api/tasks
- **Health Check**: http://localhost:5000/health

### 6️⃣ Test the Application

1. **View existing tasks** - You'll see 3 sample tasks
2. **Create a new task** - Fill the form and click "Add Task"
3. **Update status** - Use the dropdown to change task status
4. **Delete a task** - Click the "Delete" button

### 7️⃣ Stop the Application

Press `Ctrl+C` in the terminal, then run:

```bash
docker-compose down
```

This stops all containers.

To also remove the database data:

```bash
docker-compose down -v
```

## 🔍 Verify Everything is Working

### Check Running Containers

```bash
docker ps
```

You should see 3 containers:
- task-frontend
- task-backend
- task-database

### Check Logs

```bash
# View all logs
docker-compose logs

# View specific service logs
docker-compose logs backend
docker-compose logs frontend
docker-compose logs db
```

### Test API Manually

**Get all tasks:**
```bash
curl http://localhost:5000/api/tasks
```

**Create a task:**
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task","description":"Testing API"}'
```

## 🐛 Common Issues and Solutions

### Issue 1: Port Already in Use

**Error:** `Bind for 0.0.0.0:3000 failed: port is already allocated`

**Solution:**
```bash
# Find process using the port (replace 3000 with your port)
# Windows:
netstat -ano | findstr :3000

# Mac/Linux:
lsof -i :3000

# Kill the process or change port in docker-compose.yml
```

### Issue 2: Docker Not Running

**Error:** `Cannot connect to the Docker daemon`

**Solution:** Start Docker Desktop application

### Issue 3: Database Connection Failed

**Symptom:** Backend can't connect to database

**Solution:** Wait 20-30 seconds for MySQL to fully initialize

### Issue 4: "npm install" Errors

**Solution:**
```bash
# Clean rebuild
docker-compose down
docker-compose build --no-cache
docker-compose up
```

### Issue 5: Changes Not Reflecting

**Solution:**
```bash
# Rebuild containers
docker-compose down
docker-compose up --build
```

## 📊 Understanding the Logs

**Good signs to look for:**

```
✅ Database connected successfully!
✅ Backend server running on port 5000
✅ webpack compiled successfully
✅ Compiled successfully!
```

**Red flags:**

```
❌ Error: connect ECONNREFUSED
❌ Error: ER_ACCESS_DENIED_ERROR
❌ EADDRINUSE: address already in use
```

## 🎯 Next Steps

Now that it's running, try:

1. **Modify the Frontend**
   - Edit `frontend/src/App.js`
   - Changes auto-reload (hot reload)

2. **Add New API Endpoints**
   - Edit `backend/server.js`
   - Restart backend: `docker-compose restart backend`

3. **View Database**
   - Connect with MySQL client:
     ```bash
     docker-compose exec db mysql -uroot -prootpassword taskdb
     ```
   - Run SQL: `SELECT * FROM tasks;`

4. **Add More Features**
   - Task categories
   - Due dates
   - User authentication
   - Search functionality

## 🔄 Development Workflow

**Daily workflow:**

```bash
# Start work
docker-compose up

# Make changes to code
# (changes auto-reload for frontend)

# Restart specific service if needed
docker-compose restart backend

# End work
docker-compose down
```

**Fresh start:**

```bash
# Remove everything (including data)
docker-compose down -v

# Start from scratch
docker-compose up --build
```

## 💡 Pro Tips

1. **Run in background:**
   ```bash
   docker-compose up -d
   ```

2. **View live logs:**
   ```bash
   docker-compose logs -f
   ```

3. **Execute commands in container:**
   ```bash
   docker-compose exec backend sh
   ```

4. **Check container status:**
   ```bash
   docker-compose ps
   ```

5. **Clean up unused Docker resources:**
   ```bash
   docker system prune
   ```

## 📞 Getting Help

If you're stuck:

1. Check the logs: `docker-compose logs`
2. Ensure all ports are free
3. Restart Docker Desktop
4. Try rebuilding: `docker-compose up --build`
5. Check README.md for detailed explanations

## ✅ Success Checklist

- [ ] Docker Desktop is running
- [ ] All 3 containers are running (`docker ps`)
- [ ] Frontend loads at http://localhost:3000
- [ ] Can see sample tasks
- [ ] Can create new tasks
- [ ] Can update task status
- [ ] Can delete tasks
- [ ] API responds at http://localhost:5000/api/tasks

**If all checked - Congratulations! 🎉**

You've successfully deployed a microservices application with Docker!
