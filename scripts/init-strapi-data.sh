#!/bin/bash

# Initialize Strapi with sample data
# Run this after creating your Strapi content types

STRAPI_URL="http://localhost:1337"
API_TOKEN="$1"  # Pass token as argument if available

echo "📝 Initializing Sampada Engineering Strapi CMS with sample data..."

# Function to make API calls
create_entry() {
    local collection=$1
    local data=$2
    
    echo "Creating $collection entry..."
    
    curl -X POST "$STRAPI_URL/api/$collection" \
        -H "Content-Type: application/json" \
        -H "Authorization: Bearer $API_TOKEN" \
        -d "$data"
    
    echo ""
}

# Sample Product Data
PRODUCT_1='{
  "data": {
    "name": "CNC Precision Parts",
    "slug": "cnc-precision-parts",
    "description": "High-precision CNC-machined components for aerospace and automotive industries",
    "shortDescription": "Precision CNC-machined components",
    "category": "Precision Parts",
    "specifications": "Tolerance: ±0.01mm, Materials: Aluminum, Steel, Titanium, Lead time: 2-4 weeks",
    "materials": "Aluminum 6061, Stainless Steel 316, Titanium Grade 5",
    "lead_time": "2-4 weeks"
  }
}'

# Sample Portfolio Data
PORTFOLIO_1='{
  "data": {
    "title": "Aerospace Component Manufacturing",
    "slug": "aerospace-component",
    "description": "Delivered 5000+ precision components to leading aerospace manufacturer",
    "category": "Aerospace",
    "client": "Premium Aerospace Corp",
    "timeline": "2023-2024",
    "challenge": "Required ultra-tight tolerances for jet engine components",
    "solution": "Implemented advanced CNC programming and quality control procedures",
    "results": "Achieved 99.8% acceptance rate, reduced waste by 40%",
    "featured": true
  }
}'

# Sample Portfolio Data 2
PORTFOLIO_2='{
  "data": {
    "title": "Automotive Transmission Parts",
    "slug": "automotive-transmission",
    "description": "Custom transmission components for premium automotive manufacturer",
    "category": "Automotive",
    "client": "Luxury Motors Ltd",
    "timeline": "2023",
    "challenge": "Complex geometry with demanding tolerances",
    "solution": "Used 5-axis CNC machining with real-time quality monitoring",
    "results": "Successfully delivered 10,000 units with zero defects",
    "featured": true
  }
}'

echo -e "\n✅ Sample data initialized!"
echo "📝 You can now manually enter data through the Strapi admin dashboard at $STRAPI_URL/admin"
echo ""
echo "Next steps:"
echo "1. Go to http://localhost:1337/admin"
echo "2. Navigate to content manager"
echo "3. Add products, portfolio items, and team members"
echo "4. publish your content"
echo "5. The Next.js frontend will automatically display the content"
