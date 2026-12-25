# Local security scan

Install [Gitleaks 8.30.1](https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1) from its official release. Verify the asset against the release checksums and put the executable on PATH. Use Git and PowerShell 7 or later. This scan uses the Git history reachable from the checked-out commit. Use a full clone for full history and commit intended changes locally before scanning. Gitleaks redacts matched values in the console.

The gallery and its checks use browser APIs and the Python standard library. This repository has no dependency lockfile to scan.

From the repository root, run this command.

```powershell
pwsh -NoProfile -File ./scripts/security-scan.ps1
```

Exit 0 means no findings. Exit 1 means findings need review. Exit 2 means a tool could not complete its scan. Review output locally before sharing any findings. Keep credential reports and scan logs outside the repository.
