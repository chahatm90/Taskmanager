# Frontend Dockerfile
# This file contains instructions to build the frontend Docker image

# Step 1: Use official Node.js image as base
FROM node:18-alpine

# Step 2: Set working directory
WORKDIR /app

# Step 3: Copy package files
# Copying package files separately allows Docker to cache npm install
# If package.json doesn't change, Docker reuses the cached layer
COPY package*.json ./

# Step 4: Install dependencies
RUN npm install

# Step 5: Copy all source files
# This includes src/, public/, and other files
COPY . .

# Step 6: Expose port 3000
# React development server runs on port 3000 by default
EXPOSE 3000

# Step 7: Start the React development server
# This runs the application in development mode
CMD ["npm", "start"]

# For production build, you would use:
# RUN npm run build
# And serve with nginx or another static server

# Notes:
# - This is a development setup
# - For production, you'd create an optimized build
# - The app will be available at http://localhost:3000
