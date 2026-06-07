#!/bin/bash

# Install Node.js 20 using NVM
# This script helps you upgrade Node.js

echo "📦 Installing Node.js 20 using NVM..."
echo ""

# Check if NVM is installed
if ! command -v nvm &> /dev/null; then
    echo "📥 Installing NVM first..."
    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
    
    # Source nvm
    export NVM_DIR="$HOME/.nvm"
    [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
fi

# Install Node 20
echo "⬇️  Installing Node.js 20..."
nvm install 20

# Use Node 20
echo "🔄 Switching to Node.js 20..."
nvm use 20

# Set as default
echo "⭐ Setting as default..."
nvm alias default 20

# Verify
echo ""
echo "✅ Done! Installed Node.js $(node --version)"
echo ""
echo "Now run: ./scripts/do-everything.sh"
