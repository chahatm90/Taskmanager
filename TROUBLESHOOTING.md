# 🔧 Troubleshooting Guide

## Quick Diagnostics

Run these commands to check your setup:

```bash
# 1. Check Docker version
docker --version

# 2. Check Docker Compose version
docker-compose --version

# 3. Check running containers
docker ps

# 4. Check all containers (including stopped)
docker ps -a

# 5. Check logs
docker-compose logs

# 6. Check network
docker network ls
```

## Common Problems and Solutions

### 1. Docker Desktop Not Running

**Symptoms:**
- `Cannot connect to the Docker daemon at unix:///var/run/docker.sock`
- `Error response from daemon`

**Solution:**
1. Open Docker Desktop application
2. Wait for it to fully start (whale icon in system tray should be steady)
3. Try your command again

---

### 2. Port Already in Use

**Symptoms:**
```
ERROR: for frontend  Cannot start service frontend: 
Ports are not available: exposing port TCP 0.0.0.0:3000 -> 0.0.0.0:0: 
listen tcp 0.0.0.0:3000: bind: address already in use
```

**Solution A - Kill the Process:**

**Windows:**
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Note the PID (last column), then kill it
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
# Find and kill process
lsof -ti:3000 | xargs kill -9
```

**Solution B - Change Port:**

Edit `docker-compose.yml`:
```yaml
frontend:
  ports:
    - "3001:3000"  # Change 3000 to 3001
```

---

### 3. Database Connection Errors

**Symptoms:**
```
Error: connect ECONNREFUSED 172.18.0.2:3306
ER_ACCESS_DENIED_ERROR: Access denied for user
```

**Solution:**

**Wait for MySQL to Initialize:**
- MySQL takes 20-30 seconds to fully start
- Check logs: `docker-compose logs db`
- Look for: `ready for connections`

**Verify Database Service:**
```bash
# Check if database container is running
docker-compose ps db

# Check database logs
docker-compose logs db

# Test connection from backend
docker-compose exec backend sh
# Then inside container:
ping db
```

**Reset Database:**
```bash
docker-compose down -v  # Remove volumes
docker-compose up --build
```

---

### 4. Frontend Can't Reach Backend

**Symptoms:**
- Frontend loads but shows "Failed to load tasks"
- Network errors in browser console

**Solution:**

**Check Backend is Running:**
```bash
# Test backend directly
curl http://localhost:5000/health

# Or visit in browser
http://localhost:5000/api/tasks
```

**CORS Issues:**
- Check backend logs for CORS errors
- Verify CORS is enabled in `backend/server.js`
- Make sure `app.use(cors())` is present

**Network Issue:**
```bash
# Check if containers are on same network
docker network inspect microservices-app_app-network
```

---

### 5. "npm install" or Build Errors

**Symptoms:**
```
ERROR [backend 4/5] RUN npm install
npm ERR! code ENOTFOUND
```

**Solution:**

**Check Internet Connection:**
```bash
# Test from inside container
docker run --rm node:18-alpine ping -c 4 google.com
```

**Clean Build:**
```bash
# Remove all containers and images
docker-compose down
docker system prune -f

# Rebuild without cache
docker-compose build --no-cache
docker-compose up
```

**DNS Issues:**
Add to `docker-compose.yml`:
```yaml
services:
  backend:
    dns:
      - 8.8.8.8
      - 8.8.4.4
```

---

### 6. Changes Not Reflecting

**Symptoms:**
- Changed code but seeing old version
- Edited files but app doesn't update

**Solution:**

**For Frontend (should auto-reload):**
```bash
# Restart frontend container
docker-compose restart frontend

# If still not working, rebuild
docker-compose up --build frontend
```

**For Backend:**
```bash
# Restart backend
docker-compose restart backend

# Or rebuild
docker-compose up --build backend
```

**Nuclear Option:**
```bash
docker-compose down
docker-compose up --build
```

---

### 7. "Module Not Found" Errors

**Symptoms:**
```
Error: Cannot find module 'express'
Module not found: Can't resolve 'axios'
```

**Solution:**

**Backend:**
```bash
# Rebuild backend container
docker-compose build backend

# Or manually install
docker-compose exec backend npm install
```

**Frontend:**
```bash
# Rebuild frontend container
docker-compose build frontend
```

**Check package.json exists:**
```bash
ls -la backend/package.json
ls -la frontend/package.json
```

---

### 8. Database Data Lost After Restart

**Symptoms:**
- Tasks disappear when restarting
- Database resets to initial state

**Solution:**

**Use Named Volume:**
Already configured in `docker-compose.yml`:
```yaml
volumes:
  mysql-data:
```

**Verify Volume:**
```bash
# List volumes
docker volume ls

# Should see: microservices-app_mysql-data

# Inspect volume
docker volume inspect microservices-app_mysql-data
```

**Don't use `-v` flag:**
```bash
# This DELETES data:
docker-compose down -v  # ❌

# This KEEPS data:
docker-compose down  # ✅
```

---

### 9. "Permission Denied" Errors

**Symptoms:**
```
Error: EACCES: permission denied, open '/app/package.json'
```

**Solution:**

**Linux/Mac:**
```bash
# Change ownership of project files
sudo chown -R $USER:$USER .

# Or run with sudo
sudo docker-compose up
```

**Windows:**
- Run Docker Desktop as Administrator
- Check file sharing settings in Docker Desktop

---

### 10. Out of Memory/Disk Space

**Symptoms:**
```
ERROR: failed to allocate memory
no space left on device
```

**Solution:**

**Check Docker Resources:**
- Open Docker Desktop
- Go to Settings → Resources
- Increase Memory (at least 4GB)
- Increase Disk Space

**Clean Up:**
```bash
# Remove stopped containers
docker container prune

# Remove unused images
docker image prune -a

# Remove unused volumes
docker volume prune

# Remove everything unused
docker system prune -a --volumes
```

---

### 11. Slow Performance

**Symptoms:**
- Application takes minutes to load
- Containers are very slow

**Solution:**

**Allocate More Resources:**
- Docker Desktop → Settings → Resources
- Increase CPUs to 2-4
- Increase Memory to 4-8GB

**Reduce Volume Mounts:**
- Comment out development volumes in `docker-compose.yml`

**Use Production Build:**
For frontend:
```dockerfile
# In frontend/Dockerfile
RUN npm run build
# Serve with nginx
```

---

### 12. Can't Access MySQL Database

**Symptoms:**
- Can't connect with MySQL client
- "Access denied for user"

**Solution:**

**Connect from Host:**
```bash
# Using Docker's exec
docker-compose exec db mysql -uroot -prootpassword taskdb

# Using MySQL client
mysql -h 127.0.0.1 -P 3306 -uroot -prootpassword taskdb
```

**Connect from Another Container:**
```bash
docker-compose exec backend sh
# Inside container:
mysql -h db -u root -prootpassword taskdb
```

**Check Password:**
Verify in `docker-compose.yml`:
```yaml
environment:
  - MYSQL_ROOT_PASSWORD=rootpassword
```

---

## Advanced Debugging

### Access Container Shell

```bash
# Backend
docker-compose exec backend sh

# Frontend  
docker-compose exec frontend sh

# Database
docker-compose exec db bash
```

### View Container Processes

```bash
# All processes in container
docker-compose top backend
```

### Inspect Container

```bash
# Detailed container info
docker inspect task-backend

# Just IP address
docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' task-backend
```

### Network Debugging

```bash
# Test connectivity between containers
docker-compose exec backend ping db
docker-compose exec frontend ping backend

# Check DNS resolution
docker-compose exec backend nslookup db
```

### Monitor Resource Usage

```bash
# Real-time stats
docker stats

# Specific container
docker stats task-backend
```

---

## Logging Best Practices

### View Specific Service Logs

```bash
# Last 100 lines
docker-compose logs --tail=100 backend

# Follow logs (live)
docker-compose logs -f backend

# Timestamps
docker-compose logs -t backend

# Combination
docker-compose logs -f --tail=50 backend
```

### Save Logs to File

```bash
docker-compose logs > app-logs.txt
docker-compose logs backend > backend-logs.txt
```

---

## Complete Reset Procedure

If nothing else works, start fresh:

```bash
# 1. Stop and remove everything
docker-compose down -v

# 2. Remove all related containers
docker rm -f $(docker ps -aq --filter name=task-)

# 3. Remove all related images
docker rmi -f $(docker images -q --filter reference='microservices-app*')

# 4. Clean system
docker system prune -af --volumes

# 5. Rebuild from scratch
docker-compose up --build
```

---

## Getting More Help

### Collect Diagnostic Info

```bash
# System info
docker info > docker-info.txt

# All logs
docker-compose logs > all-logs.txt

# Container status
docker-compose ps > container-status.txt

# Network info
docker network inspect microservices-app_app-network > network-info.txt
```

### Check Docker Documentation

- Docker Docs: https://docs.docker.com
- Docker Compose: https://docs.docker.com/compose
- Docker Hub: https://hub.docker.com

### Common Error Messages and Meanings

| Error | Meaning | Solution |
|-------|---------|----------|
| `ECONNREFUSED` | Can't connect to service | Service not running or wrong host/port |
| `EADDRINUSE` | Port already in use | Kill process or change port |
| `EACCES` | Permission denied | Check file permissions |
| `ENOTFOUND` | DNS lookup failed | Check network or service name |
| `ETIMEDOUT` | Connection timed out | Service too slow or firewall blocking |

---

## Prevention Tips

1. **Always check Docker Desktop is running**
2. **Wait for database to fully initialize (20-30s)**
3. **Don't delete volumes unless you want to lose data**
4. **Use `docker-compose logs` to diagnose issues**
5. **Keep Docker Desktop updated**
6. **Allocate sufficient resources (4GB+ RAM)**
7. **Close unused applications to free ports**

---

## Still Stuck?

1. Check all 3 services are running: `docker ps`
2. Check logs for errors: `docker-compose logs`
3. Try complete reset procedure above
4. Verify all files are present and correctly named
5. Check firewall isn't blocking ports
6. Restart Docker Desktop
7. Restart your computer

If you see success messages in logs but still have issues, it's likely a network or port problem. Double-check your browser is accessing the correct URLs.
