-- Initialize Task Manager Database
-- This script runs automatically when MySQL container starts for the first time

-- Create tasks table
CREATE TABLE IF NOT EXISTS tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status ENUM('pending', 'in-progress', 'completed') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO tasks (title, description, status) VALUES
    ('Learn Docker', 'Understand Docker containers and images', 'in-progress'),
    ('Build Microservices', 'Create frontend, backend, and database services', 'in-progress'),
    ('Deploy Application', 'Deploy the application to production', 'pending');

-- Create index for faster queries
CREATE INDEX idx_status ON tasks(status);
CREATE INDEX idx_created_at ON tasks(created_at);

-- Display success message
SELECT 'Database initialized successfully!' AS message;
