#!/bin/bash

# Sampada Engineering - Automatic Setup Script
# This script will handle everything needed to get the project running

set -e

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║  Sampada Engineering - Complete Setup & Start Script      ║${NC}"
echo -e "${BLUE}╠════════════════════════════════════════════════════════════╣${NC}"

# Check Node version
echo -e "${BLUE}║ Step 1: Verifying Node.js Version                         ║${NC}"
NODE_VERSION=$(node --version | cut -c2-)
NODE_MAJOR=$(echo $NODE_VERSION | cut -d. -f1)

if [ "$NODE_MAJOR" -lt 18 ]; then
    echo -e "${RED}║ ❌ ERROR: Node.js v18+ required (current: v$NODE_VERSION)        ║${NC}"
    echo -e "${BLUE}╠════════════════════════════════════════════════════════════╣${NC}"
    echo -e "${YELLOW}║ Please upgrade Node.js using:                            ║${NC}"
    echo -e "${YELLOW}║                                                          ║${NC}"
    echo -e "${YELLOW}║ Option A (NVM - Recommended):                             ║${NC}"
    echo -e "${YELLOW}║   nvm install 20                                          ║${NC}"
    echo -e "${YELLOW}║   nvm use 20                                              ║${NC}"
    echo -e "${YELLOW}║   nvm alias default 20                                    ║${NC}"
    echo -e "${YELLOW}║                                                          ║${NC}"
    echo -e "${YELLOW}║ Option B (Homebrew - macOS):                              ║${NC}"
    echo -e "${YELLOW}║   brew install node@20                                    ║${NC}"
    echo -e "${YELLOW}║   brew link node@20 --force                               ║${NC}"
    echo -e "${YELLOW}║                                                          ║${NC}"
    echo -e "${YELLOW}║ After upgrade, restart this script.                      ║${NC}"
    echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
    exit 1
fi

echo -e "${GREEN}║ ✅ Node.js v$NODE_VERSION (Good!)                         ║${NC}"

# Check npm
echo -e "${BLUE}║ Step 2: Verifying npm                                     ║${NC}"
NPM_VERSION=$(npm --version)
echo -e "${GREEN}║ ✅ npm v$NPM_VERSION                                     ║${NC}"

# Clear old dependencies
echo -e "${BLUE}║ Step 3: Cleaning up old installations                    ║${NC}"
if [ -d "node_modules" ]; then
    echo -e "${YELLOW}║   Removing old frontend dependencies...                   ║${NC}"
    rm -rf node_modules package-lock.json
fi

if [ -d "backend/node_modules" ]; then
    echo -e "${YELLOW}║   Removing old backend dependencies...                    ║${NC}"
    rm -rf backend/node_modules backend/package-lock.json
fi
echo -e "${GREEN}║ ✅ Cleanup complete                                       ║${NC}"

# Install frontend dependencies
echo -e "${BLUE}║ Step 4: Installing Frontend Dependencies                  ║${NC}"
npm install --prefer-offline --no-audit
echo -e "${GREEN}║ ✅ Frontend dependencies installed                        ║${NC}"

# Install backend dependencies
echo -e "${BLUE}║ Step 5: Installing Backend Dependencies                   ║${NC}"
cd backend
npm install --prefer-offline --no-audit
cd ..
echo -e "${GREEN}║ ✅ Backend dependencies installed                         ║${NC}"

# Make scripts executable
chmod +x scripts/*.sh 2>/dev/null || true

echo -e "${BLUE}╠════════════════════════════════════════════════════════════╣${NC}"
echo -e "${GREEN}║ ✅ Setup Complete! Ready to Start                          ║${NC}"
echo -e "${BLUE}╠════════════════════════════════════════════════════════════╣${NC}"
echo ""
echo -e "${BLUE}Starting both servers...${NC}"
echo ""

# Start backend in background
echo -e "${BLUE}🚀 Starting Strapi Backend (port 1337)...${NC}"
cd backend
npm run develop > /tmp/strapi.log 2>&1 &
BACKEND_PID=$!
cd ..

# Wait for backend to start
sleep 4

if ! kill -0 $BACKEND_PID 2>/dev/null; then
    echo -e "${RED}❌ Failed to start Strapi${NC}"
    cat /tmp/strapi.log
    exit 1
fi

echo -e "${GREEN}✅ Strapi Backend is running${NC}"

# Start frontend
echo -e "${BLUE}🚀 Starting Next.js Frontend (port 3000)...${NC}"
npm run dev > /tmp/nextjs.log 2>&1 &
FRONTEND_PID=$!

# Wait for frontend
sleep 3

if ! kill -0 $FRONTEND_PID 2>/dev/null; then
    echo -e "${RED}❌ Failed to start Next.js${NC}"
    kill $BACKEND_PID 2>/dev/null || true
    cat /tmp/nextjs.log
    exit 1
fi

echo -e "${GREEN}✅ Next.js Frontend is running${NC}"

echo ""
echo -e "${BLUE}═══════════════════════════════════════════════════════════${NC}"
echo -e "${GREEN}🎉 SUCCESS! Sampada Engineering is Running${NC}"
echo -e "${BLUE}═══════════════════════════════════════════════════════════${NC}"
echo ""
echo -e "📍 Frontend:    ${BLUE}http://localhost:3000${NC}"
echo -e "📍 Strapi API:  ${BLUE}http://localhost:1337/api${NC}"
echo -e "📍 Strapi Panel: ${BLUE}http://localhost:1337/admin${NC}"
echo ""
echo -e "${YELLOW}⚠️  Press Ctrl+C to stop both servers${NC}"
echo ""

# Wait for interrupt
trap "echo '[Stopping servers...]'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null || true; exit 0" INT

wait
