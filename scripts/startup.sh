#!/bin/bash

# Sampada Engineering - Complete Project Startup Guide
# This script sets up and starts both the Strapi backend and Next.js frontend

set -e

echo "🚀 Starting Sampada Engineering Full Stack..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 20.x or higher."
    exit 1
fi

echo -e "${BLUE}Node.js version: $(node --version)${NC}"

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}📦 Installing frontend dependencies...${NC}"
    npm install
fi

if [ ! -d "backend/node_modules" ]; then
    echo -e "${YELLOW}📦 Installing backend dependencies...${NC}"
    cd backend && npm install && cd ..
fi

echo -e "${GREEN}✅ Dependencies installed${NC}"

# Start backend in the background
echo -e "${BLUE}Starting Strapi Backend on port 1337...${NC}"
cd backend
npm run develop &
BACKEND_PID=$!
cd ..

# Wait for backend to be ready
echo -e "${YELLOW}⏳ Waiting for Strapi to start...${NC}"
sleep 5

# Check if backend is running
if ! kill -0 $BACKEND_PID 2>/dev/null; then
    echo "❌ Failed to start Strapi backend"
    exit 1
fi

echo -e "${GREEN}✅ Strapi Backend is running (PID: $BACKEND_PID)${NC}"

# Start frontend
echo -e "${BLUE}Starting Next.js Frontend on port 3000...${NC}"
npm run dev &
FRONTEND_PID=$!

# Wait for frontend to start
sleep 3

if ! kill -0 $FRONTEND_PID 2>/dev/null; then
    echo "❌ Failed to start Next.js frontend"
    kill $BACKEND_PID
    exit 1
fi

echo -e "${GREEN}✅ Next.js Frontend is running (PID: $FRONTEND_PID)${NC}"

echo ""
echo -e "${GREEN}🎉 SUCCESS! Sampada Engineering is running${NC}"
echo ""
echo "📍 Frontend: http://localhost:3000"
echo "📍 Backend API: http://localhost:1337"
echo "📍 Strapi Admin: http://localhost:1337/admin"
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for interrupt signal
trap "echo 'Stopping servers...'; kill $BACKEND_PID $FRONTEND_PID; exit" INT

wait
