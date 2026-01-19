# 🧪 API Testing Guide

This guide shows you how to test the backend API directly using various tools.

## API Endpoints Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Check if backend is running |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

---

## Testing with cURL (Command Line)

### 1. Health Check

```bash
curl http://localhost:5000/health
```

**Expected Response:**
```json
{
  "status": "OK",
  "message": "Backend is running",
  "timestamp": "2025-01-19T10:30:00.000Z"
}
```

### 2. Get All Tasks

```bash
curl http://localhost:5000/api/tasks
```

**Expected Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": 1,
      "title": "Learn Docker",
      "description": "Understand Docker containers and images",
      "status": "in-progress",
      "created_at": "2025-01-19T10:00:00.000Z",
      "updated_at": "2025-01-19T10:00:00.000Z"
    }
  ]
}
```

### 3. Get Single Task

```bash
curl http://localhost:5000/api/tasks/1
```

### 4. Create New Task

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Task",
    "description": "This is a test task",
    "status": "pending"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": 4,
    "title": "Test Task",
    "description": "This is a test task",
    "status": "pending"
  }
}
```

### 5. Update Task

```bash
curl -X PUT http://localhost:5000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "completed"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Task updated successfully"
}
```

### 6. Delete Task

```bash
curl -X DELETE http://localhost:5000/api/tasks/1
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

---

## Testing with Browser (Simple GET Requests)

Just paste these URLs in your browser:

1. **Health Check:**
   ```
   http://localhost:5000/health
   ```

2. **Get All Tasks:**
   ```
   http://localhost:5000/api/tasks
   ```

3. **Get Specific Task:**
   ```
   http://localhost:5000/api/tasks/1
   ```

---

## Testing with Postman

### Setup

1. Download Postman from https://www.postman.com/downloads/
2. Install and open Postman
3. Create a new Collection called "Task Manager API"

### Create Requests

#### 1. Get All Tasks

- **Method:** GET
- **URL:** `http://localhost:5000/api/tasks`
- **Headers:** None needed
- Click **Send**

#### 2. Create Task

- **Method:** POST
- **URL:** `http://localhost:5000/api/tasks`
- **Headers:**
  - Key: `Content-Type`
  - Value: `application/json`
- **Body:** Select "raw" and "JSON"
  ```json
  {
    "title": "New Task from Postman",
    "description": "Testing API with Postman",
    "status": "pending"
  }
  ```
- Click **Send**

#### 3. Update Task

- **Method:** PUT
- **URL:** `http://localhost:5000/api/tasks/1`
- **Headers:**
  - Key: `Content-Type`
  - Value: `application/json`
- **Body:**
  ```json
  {
    "status": "completed"
  }
  ```
- Click **Send**

#### 4. Delete Task

- **Method:** DELETE
- **URL:** `http://localhost:5000/api/tasks/1`
- **Headers:** None needed
- Click **Send**

### Save Your Requests

Click "Save" after each request to keep them in your collection for reuse.

---

## Testing with Python

Install requests library:
```bash
pip install requests
```

### Example Script

```python
import requests
import json

BASE_URL = "http://localhost:5000"

# 1. Health Check
def test_health():
    response = requests.get(f"{BASE_URL}/health")
    print("Health Check:", response.json())

# 2. Get All Tasks
def get_tasks():
    response = requests.get(f"{BASE_URL}/api/tasks")
    data = response.json()
    print(f"Found {data['count']} tasks")
    return data['data']

# 3. Create Task
def create_task(title, description):
    payload = {
        "title": title,
        "description": description,
        "status": "pending"
    }
    response = requests.post(
        f"{BASE_URL}/api/tasks",
        json=payload
    )
    result = response.json()
    print(f"Created task ID: {result['data']['id']}")
    return result['data']['id']

# 4. Update Task
def update_task(task_id, status):
    payload = {"status": status}
    response = requests.put(
        f"{BASE_URL}/api/tasks/{task_id}",
        json=payload
    )
    print(f"Updated task {task_id}:", response.json())

# 5. Delete Task
def delete_task(task_id):
    response = requests.delete(f"{BASE_URL}/api/tasks/{task_id}")
    print(f"Deleted task {task_id}:", response.json())

# Run tests
if __name__ == "__main__":
    # Test health
    test_health()
    
    # Create a task
    task_id = create_task(
        "Python Test Task",
        "Created using Python requests"
    )
    
    # Update it
    update_task(task_id, "completed")
    
    # Get all tasks
    get_tasks()
    
    # Delete it
    delete_task(task_id)
```

Run the script:
```bash
python test_api.py
```

---

## Testing with JavaScript/Node.js

Install axios:
```bash
npm install axios
```

### Example Script

```javascript
const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

// 1. Health Check
async function testHealth() {
  const response = await axios.get(`${BASE_URL}/health`);
  console.log('Health Check:', response.data);
}

// 2. Get All Tasks
async function getTasks() {
  const response = await axios.get(`${BASE_URL}/api/tasks`);
  console.log(`Found ${response.data.count} tasks`);
  return response.data.data;
}

// 3. Create Task
async function createTask(title, description) {
  const response = await axios.post(`${BASE_URL}/api/tasks`, {
    title,
    description,
    status: 'pending'
  });
  console.log(`Created task ID: ${response.data.data.id}`);
  return response.data.data.id;
}

// 4. Update Task
async function updateTask(taskId, status) {
  const response = await axios.put(
    `${BASE_URL}/api/tasks/${taskId}`,
    { status }
  );
  console.log(`Updated task ${taskId}:`, response.data);
}

// 5. Delete Task
async function deleteTask(taskId) {
  const response = await axios.delete(`${BASE_URL}/api/tasks/${taskId}`);
  console.log(`Deleted task ${taskId}:`, response.data);
}

// Run tests
async function runTests() {
  try {
    // Test health
    await testHealth();
    
    // Create a task
    const taskId = await createTask(
      'JavaScript Test Task',
      'Created using Node.js axios'
    );
    
    // Update it
    await updateTask(taskId, 'completed');
    
    // Get all tasks
    await getTasks();
    
    // Delete it
    await deleteTask(taskId);
    
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

runTests();
```

Run the script:
```bash
node test_api.js
```

---

## Common Response Codes

| Code | Meaning | When You See It |
|------|---------|-----------------|
| 200 | OK | Successful GET, PUT, DELETE |
| 201 | Created | Successful POST |
| 400 | Bad Request | Missing required fields |
| 404 | Not Found | Task ID doesn't exist |
| 500 | Server Error | Backend or database error |

---

## Error Responses

### Missing Title

**Request:**
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"description": "No title"}'
```

**Response:**
```json
{
  "success": false,
  "message": "Title is required"
}
```

### Task Not Found

**Request:**
```bash
curl http://localhost:5000/api/tasks/9999
```

**Response:**
```json
{
  "success": false,
  "message": "Task not found"
}
```

### Invalid Route

**Request:**
```bash
curl http://localhost:5000/api/invalid
```

**Response:**
```json
{
  "success": false,
  "message": "Route not found"
}
```

---

## Database Testing

### Connect to MySQL

```bash
# From host machine
docker-compose exec db mysql -uroot -prootpassword taskdb

# Or use MySQL client
mysql -h 127.0.0.1 -P 3306 -uroot -prootpassword taskdb
```

### Useful SQL Queries

```sql
-- View all tasks
SELECT * FROM tasks;

-- Count tasks
SELECT COUNT(*) FROM tasks;

-- Tasks by status
SELECT status, COUNT(*) as count 
FROM tasks 
GROUP BY status;

-- Recent tasks
SELECT * FROM tasks 
ORDER BY created_at DESC 
LIMIT 5;

-- Insert task manually
INSERT INTO tasks (title, description, status) 
VALUES ('Manual Task', 'Added via SQL', 'pending');

-- Update task status
UPDATE tasks 
SET status = 'completed' 
WHERE id = 1;

-- Delete task
DELETE FROM tasks 
WHERE id = 1;

-- Clear all tasks
DELETE FROM tasks;

-- Reset auto-increment
ALTER TABLE tasks AUTO_INCREMENT = 1;
```

---

## Load Testing

### Simple Load Test with cURL

```bash
# Create 10 tasks quickly
for i in {1..10}; do
  curl -X POST http://localhost:5000/api/tasks \
    -H "Content-Type: application/json" \
    -d "{\"title\":\"Task $i\",\"description\":\"Load test task\"}" &
done
wait
echo "All requests completed"
```

### Using Apache Bench (ab)

```bash
# Install Apache Bench
# Ubuntu: sudo apt-get install apache2-utils
# Mac: Comes pre-installed

# Test with 100 requests, 10 concurrent
ab -n 100 -c 10 http://localhost:5000/health

# POST test (save JSON to file first)
echo '{"title":"Test","description":"Load test"}' > post_data.json
ab -n 100 -c 10 -p post_data.json -T application/json \
  http://localhost:5000/api/tasks
```

---

## Testing Checklist

Before deployment, test:

- [ ] Health endpoint responds
- [ ] Can retrieve all tasks
- [ ] Can retrieve single task
- [ ] Can create new task
- [ ] Can update task status
- [ ] Can delete task
- [ ] Invalid task ID returns 404
- [ ] Missing required fields returns 400
- [ ] Database connection works
- [ ] CORS allows frontend requests
- [ ] All services start correctly
- [ ] Logs show no errors

---

## Automated Testing Script

Save as `test_all.sh`:

```bash
#!/bin/bash

BASE_URL="http://localhost:5000"

echo "🧪 Starting API Tests..."
echo ""

# Test 1: Health Check
echo "1️⃣ Testing Health Check..."
curl -s $BASE_URL/health | grep -q "OK" && echo "✅ PASS" || echo "❌ FAIL"

# Test 2: Get Tasks
echo "2️⃣ Testing Get All Tasks..."
curl -s $BASE_URL/api/tasks | grep -q "success" && echo "✅ PASS" || echo "❌ FAIL"

# Test 3: Create Task
echo "3️⃣ Testing Create Task..."
RESPONSE=$(curl -s -X POST $BASE_URL/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task","description":"Auto test"}')
echo $RESPONSE | grep -q '"success":true' && echo "✅ PASS" || echo "❌ FAIL"

# Extract task ID
TASK_ID=$(echo $RESPONSE | grep -o '"id":[0-9]*' | grep -o '[0-9]*')

# Test 4: Get Single Task
echo "4️⃣ Testing Get Single Task..."
curl -s $BASE_URL/api/tasks/$TASK_ID | grep -q "Test Task" && echo "✅ PASS" || echo "❌ FAIL"

# Test 5: Update Task
echo "5️⃣ Testing Update Task..."
curl -s -X PUT $BASE_URL/api/tasks/$TASK_ID \
  -H "Content-Type: application/json" \
  -d '{"status":"completed"}' | grep -q "success" && echo "✅ PASS" || echo "❌ FAIL"

# Test 6: Delete Task
echo "6️⃣ Testing Delete Task..."
curl -s -X DELETE $BASE_URL/api/tasks/$TASK_ID | grep -q "success" && echo "✅ PASS" || echo "❌ FAIL"

echo ""
echo "🎉 Tests Complete!"
```

Run tests:
```bash
chmod +x test_all.sh
./test_all.sh
```

---

## Monitoring Tips

### Watch Logs in Real-Time

```bash
# All services
docker-compose logs -f

# Just backend
docker-compose logs -f backend

# With timestamps
docker-compose logs -f -t backend
```

### Check Container Resources

```bash
# Real-time resource usage
docker stats

# Specific container
docker stats task-backend
```

### Network Debugging

```bash
# Test connectivity
docker-compose exec backend ping db
docker-compose exec frontend ping backend

# Check DNS resolution
docker-compose exec backend nslookup db
```

---

## Next Steps

Once basic testing works:

1. **Add Authentication**
   - JWT tokens
   - User login/signup
   - Protected routes

2. **Add Validation**
   - Input validation library
   - Schema validation
   - Better error messages

3. **Add Pagination**
   - Limit results per page
   - Skip/offset parameters
   - Total count in response

4. **Add Filtering**
   - Filter by status
   - Search by title
   - Date range queries

5. **Add Rate Limiting**
   - Prevent API abuse
   - Limit requests per IP
   - Better security

Happy Testing! 🧪✨
