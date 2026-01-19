# Microservices Application with Docker Compose - Beginner's Guide

## 📋 What We're Building

A simple **Task Manager Application** with three services:
- **Frontend**: React application (user interface)
- **Backend**: Node.js/Express API (business logic)
- **Database**: MySQL (data storage)

## 🏗️ Architecture

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│  Frontend   │─────▶│   Backend   │─────▶│   MySQL     │
│  (React)    │      │  (Node.js)  │      │  Database   │
│  Port 3000  │      │  Port 5000  │      │  Port 3306  │
└─────────────┘      └─────────────┘      └─────────────┘
```

## 📁 Project Structure

```
microservices-app/
├── docker-compose.yml          # Orchestrates all services
├── frontend/
│   ├── Dockerfile             # Instructions to build frontend image
│   ├── package.json           # Frontend dependencies
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js             # Main React component
│       └── index.js           # React entry point
├── backend/
│   ├── Dockerfile             # Instructions to build backend image
│   ├── package.json           # Backend dependencies
│   └── server.js              # Express server
└── README.md                  # This file
```

## 🚀 Step-by-Step Setup

### Step 1: Prerequisites

Install these tools:
1. **Docker Desktop**: https://www.docker.com/products/docker-desktop
2. **Code Editor**: VS Code (recommended)

### Step 2: Create Project Structure

Create the folder structure shown above.

### Step 3: Understanding Docker Compose

**What is Docker Compose?**
- A tool to define and run multi-container Docker applications
- Uses a YAML file to configure all services
- Allows you to start/stop everything with one command

### Step 4: Build and Run

Open terminal in the project root directory:

```bash
# Start all services
docker-compose up --build

# Stop all services (Ctrl+C, then:)
docker-compose down

# View running containers
docker ps

# View logs
docker-compose logs -f
```

### Step 5: Access Your Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api/tasks
- **Database**: localhost:3306 (internal, accessed by backend)

## 🔍 Understanding Each Component

### Frontend (React)
- **Purpose**: User Interface
- **Technology**: React.js
- **Port**: 3000
- **What it does**: Displays tasks, sends requests to backend

### Backend (Node.js/Express)
- **Purpose**: API Server (handles business logic)
- **Technology**: Node.js with Express framework
- **Port**: 5000
- **What it does**: 
  - Receives requests from frontend
  - Processes data
  - Communicates with database
  - Sends responses back

### Database (MySQL)
- **Purpose**: Data Storage
- **Technology**: MySQL
- **Port**: 3306
- **What it does**: Stores all task data persistently

## 🐳 Docker Concepts Explained

### Dockerfile
A text file with instructions to build a Docker image.

**Example:**
```dockerfile
FROM node:18          # Base image (Node.js environment)
WORKDIR /app          # Set working directory inside container
COPY . .              # Copy files from host to container
RUN npm install       # Install dependencies
CMD ["npm", "start"]  # Command to run when container starts
```

### Docker Image
A blueprint/template for creating containers. Like a recipe.

### Docker Container
A running instance of an image. Like a dish made from a recipe.

### Docker Compose
Manages multiple containers as a single application.

## 📊 Data Flow

1. **User Action**: User clicks "Add Task" in Frontend
2. **HTTP Request**: Frontend sends POST request to Backend
3. **Processing**: Backend validates and processes the request
4. **Database**: Backend saves task to MySQL database
5. **Response**: Backend sends success response to Frontend
6. **Update UI**: Frontend displays the new task

## 🔧 Common Commands

```bash
# Build and start in detached mode (background)
docker-compose up -d --build

# Stop all services
docker-compose down

# Remove all containers, networks, and volumes
docker-compose down -v

# Restart a specific service
docker-compose restart backend

# View logs for specific service
docker-compose logs backend

# Execute command in running container
docker-compose exec backend sh

# Rebuild specific service
docker-compose build frontend
```

## 🛠️ Troubleshooting

### Problem: Port already in use
**Solution**: Stop the application using that port or change ports in docker-compose.yml

### Problem: Database connection failed
**Solution**: Wait 10-20 seconds for MySQL to fully initialize on first run

### Problem: Changes not reflecting
**Solution**: Rebuild the containers:
```bash
docker-compose down
docker-compose up --build
```

### Problem: Can't connect to database
**Solution**: Check if all containers are running:
```bash
docker-compose ps
```

## 📝 Environment Variables Explained

In `docker-compose.yml`, we use environment variables:

```yaml
environment:
  - MYSQL_ROOT_PASSWORD=rootpassword  # MySQL admin password
  - MYSQL_DATABASE=taskdb             # Database name
  - DB_HOST=db                        # Hostname of database service
```

**Why?**
- Easy to change configurations
- Keep secrets separate from code
- Different values for dev/production

## 🎯 What Happens When You Run `docker-compose up`?

1. **Reads** `docker-compose.yml`
2. **Creates** network for services to communicate
3. **Pulls** base images (node, mysql) if not present
4. **Builds** custom images using Dockerfiles
5. **Creates** volumes for persistent data
6. **Starts** containers in correct order (db → backend → frontend)
7. **Connects** containers to the network
8. **Maps** ports from containers to your computer

## 🔐 Security Notes (For Production)

This setup is for **learning purposes**. For production:
- Use environment files for secrets
- Don't expose database port publicly
- Use proper authentication
- Enable HTTPS
- Regular security updates

## 📚 Next Steps

1. Modify the frontend to add more features
2. Add more API endpoints in backend
3. Create additional database tables
4. Add authentication
5. Deploy to cloud (AWS, Azure, Google Cloud)

## 🤝 Need Help?

- Check logs: `docker-compose logs`
- Ensure Docker Desktop is running
- Make sure ports 3000, 5000, 3306 are free
- Review error messages carefully

## 📖 Additional Resources

- Docker Documentation: https://docs.docker.com
- Docker Compose Docs: https://docs.docker.com/compose
- React Documentation: https://react.dev
- Express.js Guide: https://expressjs.com
- MySQL Documentation: https://dev.mysql.com/doc

---

**Happy Learning! 🚀**
