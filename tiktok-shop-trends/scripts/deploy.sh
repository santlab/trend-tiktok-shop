#!/bin/bash

# This script deploys the TikTok Shop Trends application.

# Define variables
FRONTEND_DIR="./src/frontend"
BACKEND_DIR="./src/backend"
DOCKER_COMPOSE_FILE="./infra/docker-compose.yml"

# Build the frontend
echo "Building frontend..."
cd $FRONTEND_DIR
npm install
npm run build

# Build the backend
echo "Building backend..."
cd $BACKEND_DIR
npm install

# Deploy using Docker Compose
echo "Deploying application using Docker Compose..."
cd ../..
docker-compose -f $DOCKER_COMPOSE_FILE up --build -d

echo "Deployment completed successfully!"