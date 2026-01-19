# Backend Dockerfile
# This file contains instructions to build the backend Docker image

# Step 1: Use official Node.js image as base
# node:18-alpine is a lightweight version of Node.js
FROM node:18-alpine

# Step 2: Set working directory inside the container
# All subsequent commands will run from this directory
WORKDIR /app

# Step 3: Copy package files first (for better caching)
# Docker caches layers, so if package.json doesn't change,
# it won't reinstall dependencies
COPY package*.json ./

# Step 4: Install dependencies
# This installs all packages listed in package.json
RUN npm install

# Step 5: Copy the rest of the application code
# This copies all files from ./backend on host to /app in container
COPY . .

# Step 6: Expose port 5000
# This documents which port the container will listen on
# (doesn't actually publish the port - docker-compose does that)
EXPOSE 5000

# Step 7: Define the command to run the application
# This runs when the container starts
CMD ["node", "server.js"]

# Build this image with: docker build -t backend .
# Run this image with: docker run -p 5000:5000 backend
