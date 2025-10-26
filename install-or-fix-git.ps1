# install-or-fix-git.ps1
# Small helper script to detect Git, add it to PATH if present but not on PATH,
# and attempt to install Git using winget if it's missing.
# Messages are in Bangla to match the user's preference.

Write-Host "Git fix script shuru korchi..." -ForegroundColor Cyan

# 1) Check if git is already available in this session
$gitCmd = Get-Command git -ErrorAction SilentlyContinue
if ($gitCmd) {
    Write-Host "Git already accessible:" -ForegroundColor Green
    Write-Host "Path: $($gitCmd.Path)"
    Write-Host "Version:" -ForegroundColor Green
    git --version
    exit 0
}

Write-Host "PowerShell-e git command paoya jacche na. Local install folder gulo check korchi..." -ForegroundColor Yellow

# 2) Look for git.exe in common install locations
$checkPaths = @(
    'C:\Program Files\Git\cmd\git.exe',
    'C:\Program Files\Git\bin\git.exe',
    'C:\Program Files (x86)\Git\cmd\git.exe',
    'C:\Program Files (x86)\Git\bin\git.exe'
)

$found = $null
foreach ($p in $checkPaths) {
    if (Test-Path $p) { $found = $p; break }
}

if ($found) {
    $folder = Split-Path -Parent $found
    Write-Host "Git install ache: $found" -ForegroundColor Green
    # Check if folder is already in PATH
    $inPath = $false
    $currentPath = [Environment]::GetEnvironmentVariable('Path', 'User')
    if ($currentPath -and $currentPath -split ';' | ForEach-Object { $_.Trim() } | Where-Object { $_ -ne '' } | Where-Object { $_ -ieq $folder }) {
        $inPath = $true
    }

    if ($inPath) {
        Write-Host "Git folder already user PATH-e ache." -ForegroundColor Green
        Write-Host "Restart PowerShell and try: git --version" -ForegroundColor Cyan
    } else {
        Write-Host "Git folder PATH-e nai. Ami user PATH-e add korchi (no admin required)." -ForegroundColor Yellow
        # Append to user PATH only
        $newUserPath = if ($currentPath) { "$currentPath;$folder" } else { $folder }
        try {
            setx PATH $newUserPath | Out-Null
            Write-Host "User PATH update hoyeche. PowerShell close kore abar open korun (ba PC reboot)." -ForegroundColor Green
            Write-Host "Tarpor verify korun: git --version" -ForegroundColor Cyan
        } catch {
            Write-Host "PATH update korte problem hoise: $_" -ForegroundColor Red
            Write-Host "Apni GUI diye manually PATH add korte paren (Control Panel → Advanced system settings → Environment Variables → Path → Edit → New)." -ForegroundColor Yellow
        }
    }
    exit 0
}

Write-Host "Local install-o paoa gelo na. Winget thakle ami automatic install try korbo." -ForegroundColor Yellow

# 3) Try to install via winget if available
$winget = Get-Command winget -ErrorAction SilentlyContinue
if ($winget) {
    Write-Host "winget paoa gelo. Git install korchi (automatic)." -ForegroundColor Cyan
    Write-Host "Note: ei step-e apnake admin prompt aste pare. Accept korben." -ForegroundColor Yellow
    # Attempt non-interactive accept of agreements
    $args = 'install', '--id', 'Git.Git', '-e', '--accept-source-agreements', '--accept-package-agreements'
    $proc = Start-Process -FilePath "winget" -ArgumentList $args -NoNewWindow -Wait -PassThru
    if ($proc.ExitCode -eq 0) {
        Write-Host "winget diye install successful. PowerShell abar open kore verify korun:" -ForegroundColor Green
        Write-Host "git --version" -ForegroundColor Cyan
    } else {
        Write-Host "winget install fail korse (ExitCode: $($proc.ExitCode))." -ForegroundColor Red
        Write-Host "Apni manual install korte paren: https://git-scm.com/download/win" -ForegroundColor Yellow
        Start-Process "https://git-scm.com/download/win"
    }
    exit 0
}

Write-Host "winget paoa jayni. Ami browser-e download page khulchi, manual install korun." -ForegroundColor Yellow
Start-Process "https://git-scm.com/download/win"
Write-Host "Installer download kore run korun. Installation time-e 'Use Git from the Windows Command Prompt' option select korun jate PATH-e add hoy." -ForegroundColor Cyan

Write-Host "Script sesh. Jodi kono error thake, ekhane output copy kore pathaben." -ForegroundColor Green

# End of script
