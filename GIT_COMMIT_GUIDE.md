# Git Commit & Repository Guide

## Repository Structure

\`\`\`
fueleu-maritime/
├── backend/              # Node.js + Express backend
├── frontend/             # React + Vite frontend
├── README.md             # Main documentation
├── VERSION_CONTROL.md    # This file
├── INSTALLATION_GUIDE.md # Setup instructions
├── AGENT_WORKFLOW.md     # AI agent usage documentation
├── REFLECTION.md         # Development reflection
└── .gitignore
\`\`\`

## Commit Message Convention

Follow Conventional Commits format:

\`\`\`
<type>(<scope>): <subject>

<body>

<footer>
\`\`\`

### Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style (formatting, missing semicolons)
- **refactor**: Code refactoring without feature changes
- **perf**: Performance improvements
- **test**: Adding or updating tests
- **chore**: Build, dependencies, or tooling

### Scopes

- **backend**: Changes in backend code
- **frontend**: Changes in frontend code
- **db**: Database schema or migrations
- **config**: Configuration files
- **docs**: Documentation

### Examples

\`\`\`
feat(backend): add pooling allocation algorithm
fix(frontend): resolve Chart rendering on Compare tab
docs(backend): document hexagonal architecture
chore(dependencies): update Express to 4.18.2
test(backend): add unit tests for CB calculation
\`\`\`

## Commit Workflow

### Single Feature

\`\`\`bash
# Create feature branch
git checkout -b feat/banking-functionality

# Make changes in logical steps
git add src/core/domain/banking.ts
git commit -m "feat(core): add banking domain entities"

git add src/adapters/inbound/http/banking-controller.ts
git commit -m "feat(backend): add banking controller endpoints"

git add frontend/src/adapters/ui/tabs/BankingTab.tsx
git commit -m "feat(frontend): add Banking tab UI component"

# Push to remote
git push origin feat/banking-functionality

# Create Pull Request, get reviews, merge
\`\`\`

### Bugfix

\`\`\`bash
# Create bugfix branch from main
git checkout -b fix/compliance-calculation-error

# Fix and commit
git add src/core/domain/compliance.ts
git commit -m "fix(backend): correct CB calculation formula"

# Push and PR
git push origin fix/compliance-calculation-error
\`\`\`

## Branch Naming Convention

\`\`\`
<type>/<description>
<type>/<issue-number>-<description>
\`\`\`

### Examples

\`\`\`
feat/routes-filtering
fix/database-connection-pooling
docs/api-documentation
refactor/controller-structure
test/compliance-use-case
chore/update-dependencies
\`\`\`

## Pull Request Template

\`\`\`markdown
## Description
Brief description of changes

## Type of Change
- [ ] New feature
- [ ] Bug fix
- [ ] Documentation update
- [ ] Code refactoring

## Changes Made
- Change 1
- Change 2
- Change 3

## Testing
Describe how you tested these changes

## Related Issues
Closes #123

## Checklist
- [ ] Code follows style guidelines
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No breaking changes
- [ ] Builds successfully
- [ ] Tests pass
\`\`\`

## Cherry-pick Commits

\`\`\`bash
# Copy specific commit to current branch
git cherry-pick <commit-hash>

# Resolve conflicts if any
git add .
git cherry-pick --continue

# Abort if needed
git cherry-pick --abort
\`\`\`

## Rebase vs Merge

### Rebase (Linear history - preferred)
\`\`\`bash
git checkout feat/my-feature
git rebase main
git push --force-with-lease

# Then merge
git checkout main
git merge --ff-only feat/my-feature
\`\`\`

### Merge (Preserves branch history)
\`\`\`bash
git checkout main
git merge --no-ff feat/my-feature
git push
\`\`\`

## Release Process

### Version Numbering (Semantic Versioning)

Format: `MAJOR.MINOR.PATCH`

- **MAJOR**: Breaking changes
- **MINOR**: New features (backward compatible)
- **PATCH**: Bug fixes

### Release Checklist

\`\`\`bash
# 1. Ensure all tests pass
npm test

# 2. Build projects
npm run build

# 3. Create release branch
git checkout -b release/1.0.0

# 4. Update version in package.json files
# backend/package.json: "version": "1.0.0"
# frontend/package.json: "version": "1.0.0"

# 5. Create changelog entry
# Add to CHANGELOG.md

# 6. Commit
git commit -am "release(1.0.0): version bump"

# 7. Create tag
git tag -a v1.0.0 -m "Release version 1.0.0"

# 8. Push
git push origin release/1.0.0
git push origin v1.0.0

# 9. Merge back to main
git checkout main
git merge --no-ff release/1.0.0

# 10. Merge to develop
git checkout develop
git merge --no-ff main
\`\`\`

## Useful Git Commands

\`\`\`bash
# View commits with visualization
git log --graph --oneline --all

# Show changes before committing
git diff
git diff --staged

# Undo last commit (keep changes)
git reset HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1

# Find commit that introduced a bug
git bisect start
git bisect bad
git bisect good v1.0.0

# View file history
git log -p -- src/file.ts

# See who changed each line
git blame src/file.ts

# Search commits by message
git log --grep="pooling"

# Search commits by author
git log --author="John Doe"

# Stash temporary changes
git stash
git stash pop
\`\`\`

## CI/CD Integration

### GitHub Actions Setup

Create `.github/workflows/test.yml`:

\`\`\`yaml
name: Tests & Build

on: [push, pull_request]

jobs:
  backend:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: fueleu_test
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18.17.0
      - run: cd backend && npm ci
      - run: cd backend && npm run build
      - run: cd backend && npm test
        env:
          DATABASE_URL: postgresql://postgres:postgres@localhost:5432/fueleu_test

  frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18.17.0
      - run: cd frontend && npm ci
      - run: cd frontend && npm run build
      - run: cd frontend && npm test
\`\`\`

## Code Review Guidelines

### Before Submitting PR

- [ ] All tests pass: `npm test`
- [ ] Code builds: `npm run build`
- [ ] Linting passes: `npm run lint`
- [ ] Code formatted: `npm run format`
- [ ] Commits are descriptive
- [ ] No console.logs in production code
- [ ] No commented-out code
- [ ] Documentation updated

### Review Focus Areas

1. **Architecture**: Follows hexagonal pattern?
2. **Testing**: Are critical paths tested?
3. **Performance**: Any obvious bottlenecks?
4. **Security**: Input validation, SQL injection risks?
5. **Maintainability**: Clear naming, comments needed?
6. **Consistency**: Follows project conventions?

## Rollback Procedures

### Rollback Recent Commit

\`\`\`bash
# Identify bad commit
git log -5

# Create revert commit
git revert <commit-hash>
git push origin main
\`\`\`

### Rollback Released Version

\`\`\`bash
# Find release tag
git tag -l

# Rollback to previous tag
git checkout v0.9.0
git tag -a v1.0.0-rollback
git push origin v1.0.0-rollback

# Or reset branch
git reset --hard v0.9.0
git push --force-with-lease origin main
\`\`\`

## Disaster Recovery

### Lost Commits

\`\`\`bash
# Find lost commit
git reflog

# Restore
git checkout <lost-commit-hash>
\`\`\`

### Accidentally Deleted Branch

\`\`\`bash
# See all branch deletions
git reflog

# Restore branch
git checkout -b restored-branch <previous-sha>
\`\`\`
\`\`\`
