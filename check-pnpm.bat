@echo off
echo 🔍 Checking package manager usage in SARA project...

REM Check if pnpm is installed
pnpm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ pnpm is not installed!
    echo 📥 Install pnpm with: npm install -g pnpm
    pause
    exit /b 1
)

echo ✅ pnpm is installed
pnpm --version

REM Check if package-lock.json exists (should not)
if exist "package-lock.json" (
    echo ⚠️  package-lock.json found - this should be removed!
    echo 🗑️  Run: del package-lock.json
)

REM Check if pnpm-lock.yaml exists (should exist)
if exist "pnpm-lock.yaml" (
    echo ✅ pnpm-lock.yaml found - correct!
) else (
    echo ⚠️  pnpm-lock.yaml not found
    echo 🔄 Run: pnpm install
)

REM Check .npmrc
if exist ".npmrc" (
    echo ✅ .npmrc configuration found
) else (
    echo ⚠️  .npmrc not found
)

REM Check package.json for pnpm configuration
findstr /C:"packageManager.*pnpm" package.json >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ package.json configured for pnpm
) else (
    echo ⚠️  package.json not configured for pnpm
)

echo.
echo 📋 Commands to use in this project:
echo    pnpm install    # Install dependencies
echo    pnpm start      # Start the server
echo    pnpm run dev    # Development mode
echo    pnpm add ^<pkg^>  # Add package
echo    pnpm remove ^<pkg^> # Remove package
echo.
echo 🚫 Do NOT use: npm install, npm start, etc.
echo ✅ Always use: pnpm commands
echo.
pause
