#!/bin/bash
# Script to ensure pnpm is used in SARA project

echo "🔍 Checking package manager usage in SARA project..."

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm is not installed!"
    echo "📥 Install pnpm with: npm install -g pnpm"
    exit 1
fi

echo "✅ pnpm is installed: $(pnpm --version)"

# Check if package-lock.json exists (should not)
if [ -f "package-lock.json" ]; then
    echo "⚠️  package-lock.json found - this should be removed!"
    echo "🗑️  Run: rm package-lock.json"
fi

# Check if pnpm-lock.yaml exists (should exist)
if [ -f "pnpm-lock.yaml" ]; then
    echo "✅ pnpm-lock.yaml found - correct!"
else
    echo "⚠️  pnpm-lock.yaml not found"
    echo "🔄 Run: pnpm install"
fi

# Check .npmrc
if [ -f ".npmrc" ]; then
    echo "✅ .npmrc configuration found"
else
    echo "⚠️  .npmrc not found"
fi

# Check package.json for pnpm configuration
if grep -q "packageManager.*pnpm" package.json; then
    echo "✅ package.json configured for pnpm"
else
    echo "⚠️  package.json not configured for pnpm"
fi

echo ""
echo "📋 Commands to use in this project:"
echo "   pnpm install    # Install dependencies"
echo "   pnpm start      # Start the server"
echo "   pnpm run dev    # Development mode"
echo "   pnpm add <pkg>  # Add package"
echo "   pnpm remove <pkg> # Remove package"
echo ""
echo "🚫 Do NOT use: npm install, npm start, etc."
echo "✅ Always use: pnpm commands"
