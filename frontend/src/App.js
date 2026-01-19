// Main React Component - Task Manager
// This component displays and manages tasks

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// API Base URL - connects to backend service
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  // State Management
  // useState hook creates state variables that React tracks
  const [tasks, setTasks] = useState([]);           // Array of tasks
  const [loading, setLoading] = useState(true);     // Loading state
  const [error, setError] = useState(null);         // Error messages
  const [newTask, setNewTask] = useState({          // Form data for new task
    title: '',
    description: ''
  });

  // Fetch tasks from backend when component loads
  // useEffect runs after component renders
  useEffect(() => {
    fetchTasks();
  }, []); // Empty array means: run only once when component mounts

  // Function to fetch all tasks from API
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Make GET request to backend
      const response = await axios.get(`${API_URL}/api/tasks`);
      
      // Update state with fetched tasks
      setTasks(response.data.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError('Failed to load tasks. Make sure the backend is running.');
      setLoading(false);
    }
  };

  // Function to create a new task
  const handleCreateTask = async (e) => {
    e.preventDefault(); // Prevent form from refreshing the page
    
    // Validation
    if (!newTask.title.trim()) {
      alert('Please enter a task title');
      return;
    }
    
    try {
      // Make POST request to backend
      await axios.post(`${API_URL}/api/tasks`, {
        title: newTask.title,
        description: newTask.description,
        status: 'pending'
      });
      
      // Clear form
      setNewTask({ title: '', description: '' });
      
      // Refresh task list
      fetchTasks();
    } catch (err) {
      console.error('Error creating task:', err);
      alert('Failed to create task');
    }
  };

  // Function to update task status
  const handleUpdateStatus = async (taskId, newStatus) => {
    try {
      // Make PUT request to backend
      await axios.put(`${API_URL}/api/tasks/${taskId}`, {
        status: newStatus
      });
      
      // Refresh task list
      fetchTasks();
    } catch (err) {
      console.error('Error updating task:', err);
      alert('Failed to update task');
    }
  };

  // Function to delete a task
  const handleDeleteTask = async (taskId) => {
    // Confirm deletion
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }
    
    try {
      // Make DELETE request to backend
      await axios.delete(`${API_URL}/api/tasks/${taskId}`);
      
      // Refresh task list
      fetchTasks();
    } catch (err) {
      console.error('Error deleting task:', err);
      alert('Failed to delete task');
    }
  };

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return '#f59e0b'; // Orange
      case 'in-progress':
        return '#3b82f6'; // Blue
      case 'completed':
        return '#10b981'; // Green
      default:
        return '#6b7280'; // Gray
    }
  };

  // Render loading state
  if (loading) {
    return (
      <div className="app">
        <div className="loading">Loading tasks...</div>
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div className="app">
        <div className="error">
          {error}
          <button onClick={fetchTasks} className="retry-button">
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Main render - JSX (JavaScript XML)
  return (
    <div className="app">
      <div className="container">
        {/* Header */}
        <header className="header">
          <h1>📋 Task Manager</h1>
          <p>Microservices Application Demo</p>
        </header>

        {/* Create Task Form */}
        <div className="card">
          <h2>Create New Task</h2>
          <form onSubmit={handleCreateTask} className="task-form">
            <input
              type="text"
              placeholder="Task title *"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              className="input"
            />
            <textarea
              placeholder="Task description (optional)"
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
              className="textarea"
              rows="3"
            />
            <button type="submit" className="button button-primary">
              Add Task
            </button>
          </form>
        </div>

        {/* Task List */}
        <div className="card">
          <div className="task-header">
            <h2>Your Tasks</h2>
            <span className="task-count">{tasks.length} tasks</span>
          </div>
          
          {tasks.length === 0 ? (
            <p className="no-tasks">No tasks yet. Create one above!</p>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <div key={task.id} className="task-item">
                  <div className="task-content">
                    <h3>{task.title}</h3>
                    {task.description && (
                      <p className="task-description">{task.description}</p>
                    )}
                    <div className="task-meta">
                      <span className="task-date">
                        Created: {formatDate(task.created_at)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="task-actions">
                    <select
                      value={task.status}
                      onChange={(e) => handleUpdateStatus(task.id, e.target.value)}
                      className="status-select"
                      style={{ borderColor: getStatusColor(task.status) }}
                    >
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                    
                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className="button button-danger"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="footer">
          <p>🐳 Running on Docker | Frontend → Backend → MySQL Database</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
