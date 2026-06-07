#!/bin/bash

# Sampada Engineering - Integration Verification Script
# Run this to verify everything is configured correctly

echo "🔍 Sampada Engineering - Integration Verification"
echo "=================================================="
echo ""

ERRORS=0
WARNINGS=0

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check Node.js version
echo -e "${BLUE}Checking Node.js version...${NC}"
NODE_VERSION=$(node --version | cut -c2- | cut -d. -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}❌ Node.js v18+ required (current: $(node --version))${NC}"
    ERRORS=$((ERRORS + 1))
else
    echo -e "${GREEN}✅ Node.js $(node --version)${NC}"
fi

# Check npm version
echo -e "\n${BLUE}Checking npm version...${NC}"
if command -v npm &> /dev/null; then
    echo -e "${GREEN}✅ npm $(npm --version)${NC}"
else
    echo -e "${RED}❌ npm not found${NC}"
    ERRORS=$((ERRORS + 1))
fi

# Check if node_modules exists
echo -e "\n${BLUE}Checking dependencies...${NC}"
if [ -d "node_modules" ]; then
    echo -e "${GREEN}✅ Frontend dependencies installed${NC}"
else
    echo -e "${YELLOW}⚠️  Frontend dependencies not installed${NC}"
    echo "   Run: npm install"
    WARNINGS=$((WARNINGS + 1))
fi

if [ -d "backend/node_modules" ]; then
    echo -e "${GREEN}✅ Backend dependencies installed${NC}"
else
    echo -e "${YELLOW}⚠️  Backend dependencies not installed${NC}"
    echo "   Run: cd backend && npm install"
    WARNINGS=$((WARNINGS + 1))
fi

# Check configuration files
echo -e "\n${BLUE}Checking configuration files...${NC}"

config_files=(
    ".env.local"
    "tsconfig.json"
    "next.config.js"
    "tailwind.config.ts"
    ".stylelintrc.json"
    "backend/.env"
    "backend/tsconfig.json"
)

for file in "${config_files[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✅ $file${NC}"
    else
        echo -e "${RED}❌ Missing $file${NC}"
        ERRORS=$((ERRORS + 1))
    fi
done

# Check library files
echo -e "\n${BLUE}Checking library files...${NC}"

lib_files=(
    "lib/strapi.ts"
    "lib/hooks/useStrapi.ts"
)

for file in "${lib_files[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✅ $file${NC}"
    else
        echo -e "${RED}❌ Missing $file${NC}"
        ERRORS=$((ERRORS + 1))
    fi
done

# Check component files
echo -e "\n${BLUE}Checking component files...${NC}"

component_files=(
    "components/strapi/ProductsSection.tsx"
    "components/strapi/PortfolioSection.tsx"
)

for file in "${component_files[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✅ $file${NC}"
    else
        echo -e "${RED}❌ Missing $file${NC}"
        ERRORS=$((ERRORS + 1))
    fi
done

# Check Strapi collections
echo -e "\n${BLUE}Checking Strapi content types...${NC}"

strapi_types=(
    "backend/src/api/product/content-types/product/schema.json"
    "backend/src/api/portfolio/content-types/portfolio/schema.json"
    "backend/src/api/team/content-types/team/schema.json"
)

for file in "${strapi_types[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✅ $(basename $(dirname $file))${NC}"
    else
        echo -e "${RED}❌ Missing $(basename $(dirname $file)) collection${NC}"
        ERRORS=$((ERRORS + 1))
    fi
done

# Check documentation files
echo -e "\n${BLUE}Checking documentation...${NC}"

docs=(
    "STRAPI_SETUP.md"
    "INTEGRATION_COMPLETE.md"
    "README_INTEGRATION.md"
)

for doc in "${docs[@]}"; do
    if [ -f "$doc" ]; then
        echo -e "${GREEN}✅ $doc${NC}"
    else
        echo -e "${RED}❌ Missing $doc${NC}"
        ERRORS=$((ERRORS + 1))
    fi
done

# Summary
echo -e "\n=================================================="
echo -e "${BLUE}Summary${NC}"
echo -e "=================================================="

if [ $ERRORS -eq 0 ] && [ $WARNINGS -eq 0 ]; then
    echo -e "${GREEN}✅ All checks passed! Project is ready to use.${NC}"
    echo ""
    echo "Next steps:"
    echo "  1. npm install (if not done)"
    echo "  2. cd backend && npm install"  
    echo "  3. ./scripts/startup.sh"
    echo ""
    exit 0
elif [ $ERRORS -eq 0 ]; then
    echo -e "${YELLOW}⚠️  $WARNINGS warning(s) - install dependencies and you're ready!${NC}"
    exit 0
else
    echo -e "${RED}❌ $ERRORS error(s) found${NC}"
    exit 1
fi
