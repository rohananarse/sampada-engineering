#!/bin/bash

# Quick Strapi Database Reset
# Run this if Strapi won't start or you want to reset

echo "🔄 Resetting Strapi Database..."

cd backend

echo "Removing cache and database..."
rm -rf .strapi .tmp dist node_modules/.cache

echo "Rebuilding Strapi..."
npm run build

echo ""
echo "✅ Database reset complete!"
echo ""
echo "To start Strapi, run:"
echo "  cd backend && npm run develop"
