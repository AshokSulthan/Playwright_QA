# Create the v0.2 pull request (Windows PowerShell)

1. Extract the zip to a NEW folder; keep your v0.1 folder untouched. Open the extracted `playwright-quality-lab` folder in VS Code/Cursor. Run `npm install`, then `npx playwright install chromium firefox webkit`, then `npm run check`, `npm test`, `npm run test:e2e`, `npm audit`. Review test output. If validation cannot finish, open a draft PR and do not mark tests passed.
2. GitHub repository `AshokSulthan/Playwright_QA` was empty at last inspection. Confirm remote state first:

```powershell
 git ls-remote --heads https://github.com/AshokSulthan/Playwright_QA.git
```

If empty (and the command succeeded), clone into a fresh sibling folder (change the paths as needed):

```powershell
 git clone https://github.com/AshokSulthan/Playwright_QA.git Playwright_QA
 Set-Location Playwright_QA
 git symbolic-ref HEAD refs/heads/main
 git commit --allow-empty -m "Initialize portfolio repository"
 git push -u origin main
```

If `main` already exists, do not initialize or force-push; clone the repo and switch to main. If a different default branch exists, use that as the PR base. Then create a feature branch:

```powershell
 git switch -c feature/enterprise-quality-lab-v02
```

Copy the extracted project contents, including hidden `.github` and `.gitignore`, into the clone. Do not copy `node_modules`, `test-results`, `playwright-report`, generated `reports/evidence.json`, `.git` or secrets. Include the newly generated `package-lock.json`. Example from inside the clone (change source path):

```powershell
 $source = 'C:\path\to\playwright-quality-lab'
 Get-ChildItem -LiteralPath $source -Force | Where-Object { $_.Name -notin @('.git','node_modules','test-results','playwright-report','reports','.env') } | Copy-Item -Destination . -Recurse -Force
 New-Item -ItemType Directory -Force reports | Out-Null
 New-Item -ItemType File -Force reports/.gitkeep | Out-Null
 git status --short
 git add -A
 git diff --cached --stat
 git diff --cached --check
 git commit -m "Build enterprise Playwright quality engineering lab v0.2"
 git push -u origin feature/enterprise-quality-lab-v02
```

Open the repository on GitHub and select Compare & pull request, base `main`, compare `feature/enterprise-quality-lab-v02`. Use the PR template, check what actually passed, attach evidence, and leave as draft if checks are pending. No merge is required. Review CI and resolve failures first. Azure Pipelines YAML is provided but not connected; Azure Repos PR validation may need a branch policy.
