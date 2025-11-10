# Version Control & Dependency Management

## Node.js & npm Version Requirements

### Tested & Supported Versions

| Component | Version | Notes |
|-----------|---------|-------|
| Node.js | 18.17.0 LTS | Minimum for this project |
| Node.js | 20.x LTS | Also supported (latest stable) |
| npm | 9.6.0+ | Minimum version |
| npm | 10.x | Recommended |
| TypeScript | 5.3.3+ | Backend & Frontend |
| React | 18.2.0 | Frontend only |
| PostgreSQL | 14+ | Minimum for JSON features |

### Using .nvmrc

Both backend and frontend include `.nvmrc` files:

\`\`\`bash
# Automatically use correct Node version
nvm use

# If not installed, install it
nvm install

# Set as default
nvm alias default 18.17.0
\`\`\`

## React Version Compatibility

| React Version | Next.js? | Use Case |
|---------------|----------|----------|
| 18.2.0 | No | Current setup (Vite) |
| 19.x | No | Upgrade candidate (experimental) |
| 17.x | Not supported | Too old for Vite |

**Important**: This project uses **Vite**, not Next.js, so we avoid Next.js-specific features like server-side rendering or API routes. React 18 hooks and features are fully supported.

## Node.js LTS Support Timeline

| Version | EOL | Status |
|---------|-----|--------|
| 18.x | 2025-04-30 | Active LTS (safe) |
| 20.x | 2026-04-30 | Active LTS (latest) |
| 22.x | 2027-04-30 | Latest release |

**Recommendation**: Start with 18.17.0 for stability. Plan upgrade to 20.x before April 2025.

## Dependency Version Pinning

### Backend Dependencies

Package versions are specified in `backend/package.json`:

\`\`\`json
{
  "dependencies": {
    "express": "^4.18.2",
    "pg": "^8.11.3",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1"
  }
}
\`\`\`

**Version Symbols:**
- `^` (caret): Allow patch and minor updates
- `~` (tilde): Allow only patch updates  
- Exact: Pin to specific version

### Frontend Dependencies

\`\`\`json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "recharts": "^2.10.3",
    "tailwindcss": "^4.0.0"
  }
}
\`\`\`

## Managing Dependencies

### Update Packages

\`\`\`bash
# Check for outdated packages
npm outdated

# Update all minor/patch versions (safe)
npm update

# Update to latest version (breaking changes possible)
npm install package-name@latest

# Pin exact version
npm install package-name@1.2.3 --save
\`\`\`

### Lockfile Strategy

Both backends include `package-lock.json`:

\`\`\`bash
# Always use lockfile in CI/production
npm ci  # "Clean Install" - uses exact versions from lockfile

# During development, safe to use
npm install  # May update minor/patch versions
\`\`\`

**Recommendation**: Commit `package-lock.json` to Git to ensure reproducible builds.

## Troubleshooting Version Issues

### Mismatched Node Versions

\`\`\`bash
# Problem: Module not found, strange errors
# Solution:
nvm use 18.17.0
rm -rf node_modules package-lock.json
npm install
\`\`\`

### Module Not Found After npm install

\`\`\`bash
# Clear cache
npm cache clean --force

# Reinstall
rm -rf node_modules package-lock.json
npm install
\`\`\`

### TypeScript Errors

\`\`\`bash
# Rebuild TypeScript
npm run build

# Clear TS cache (Vite frontend)
rm -rf dist .vite

# Restart dev server
npm run dev
\`\`\`

## CI/CD Version Specifications

### GitHub Actions Example

\`\`\`yaml
name: Test & Build
on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [18.17.0, 20.x]
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: \${{ matrix.node-version }}
      - run: npm ci
      - run: npm run build
      - run: npm test
\`\`\`

## Security Vulnerabilities

Check for security issues:

\`\`\`bash
# Audit current packages
npm audit

# Fix automatically (if possible)
npm audit fix

# Fix with breaking changes (caution)
npm audit fix --force

# Generate detailed report
npm audit --json > audit-report.json
\`\`\`

## Deployment Version Locking

### Production Deployment

For Vercel or similar platforms, lock versions:

\`\`\`json
{
  "engines": {
    "node": "18.17.0",
    "npm": "9.6.0"
  }
}
\`\`\`

This ensures your production environment matches development.

### Docker Production Build

\`\`\`dockerfile
FROM node:18.17.0-alpine

# Use exact versions
COPY package*.json ./
RUN npm ci  # Clean install with lockfile

COPY . .
RUN npm run build
\`\`\`

## Migration Guide: Upgrading Versions

### From Node 18 to Node 20

\`\`\`bash
# 1. Backup current state
git commit -m "Pre-upgrade backup"

# 2. Install new version
nvm install 20

# 3. Switch and test
nvm use 20

# 4. Clean reinstall
rm -rf node_modules package-lock.json
npm install

# 5. Run full test suite
npm run build
npm test

# 6. Update .nvmrc if stable
echo "20.11.0" > .nvmrc

# 7. Commit
git commit -am "Upgrade to Node 20"
\`\`\`

## Dependency Security Checklist

- [ ] Run `npm audit` regularly (weekly)
- [ ] Pin exact versions for production
- [ ] Use `npm ci` in CI/CD pipelines
- [ ] Review `package-lock.json` changes in PRs
- [ ] Monitor dependabot alerts (if using GitHub)
- [ ] Test thoroughly after updating major versions
- [ ] Keep Node.js LTS version current

## Reference Links

- [Node.js Release Schedule](https://nodejs.org/en/about/previous-releases)
- [npm Documentation](https://docs.npmjs.com/)
- [React Version Support](https://react.dev/blog/2024/08/22/react-19)
- [npm Audit Documentation](https://docs.npmjs.com/cli/v8/commands/npm-audit)
- [nvm GitHub](https://github.com/nvm-sh/nvm)
\`\`\`

\`\`\`

```text file=".gitignore"
# Dependencies
node_modules/
package-lock.json
pnpm-lock.yaml

# Build output
dist/
build/
*.tsbuildinfo

# Development
.env
.env.local
.env.*.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~
.DS_Store

# Logs
logs/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Testing
coverage/
.nyc_output/

# Misc
.cache/
temp/
tmp/

# OS
.DS_Store
Thumbs.db
