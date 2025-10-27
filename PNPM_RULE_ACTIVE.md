# SARA Project - Always Use pnpm

## Workspace Configuration
This project is configured to **ALWAYS use pnpm** instead of npm.

## Active Rules:
- ✅ **pnpm-only rule**: Automatically suggests pnpm commands
- ✅ **Workspace-wide**: Applies to all files and terminals
- ✅ **Permanent**: Active across all sessions
- ✅ **Auto-correction**: Suggests pnpm alternatives

## Package Manager Commands:
```bash
# Use these commands:
pnpm install          # Instead of npm install
pnpm start           # Instead of npm start  
pnpm run dev         # Instead of npm run dev
pnpm add <package>   # Instead of npm install <package>
pnpm remove <package> # Instead of npm uninstall <package>
pnpm test            # Instead of npm test
```

## Project Files:
- `pnpm-lock.yaml` - Lock file (not package-lock.json)
- `.cursor/rules/pnpm.md` - Rule documentation
- `.cursor/workspace.json` - Workspace configuration

## Why pnpm for SARA:
- 🚀 **Faster**: Up to 2x faster than npm
- 💾 **Efficient**: Saves disk space with hard links
- 🔒 **Reliable**: Stricter dependency resolution
- 🏗️ **Modern**: Better for complex projects like SARA

## Status: ✅ ACTIVE PERMANENTLY
This rule is now active for this workspace and will persist across all sessions.
