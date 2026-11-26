# 팔라티노 멤버스 관리자 화면 — 이 PC 안에서만 열리는 작은 웹서버 (http://localhost:4300)
# '관리자 열기.bat'이 실행합니다. 이 창을 닫으면 관리자 화면도 멈춥니다.
# 화면 파일만 이 PC에서 보여 주고, 데이터는 회사 서버(site\admin-config.json 의 apiBase)에서 가져옵니다.
# 윈도우에 기본으로 들어 있는 PowerShell만 사용합니다 (따로 설치할 프로그램 없음).

$ErrorActionPreference = 'Stop'
$port = 4300
$url = "http://localhost:$port/admin/"
$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot 'site'))

if (-not (Test-Path -LiteralPath (Join-Path $root 'admin\index.html'))) {
    Write-Host "관리자 화면 파일(site 폴더)을 찾을 수 없습니다. 폴더를 통째로 다시 복사해 주세요."
    Read-Host "Enter 키를 누르면 닫힙니다"
    exit 1
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
try {
    $listener.Start()
} catch {
    # 이미 다른 창에서 실행 중이면 브라우저만 연다
    Write-Host "관리자 화면이 이미 다른 창에서 실행 중입니다. 브라우저를 엽니다."
    Write-Host "(다른 폴더의 관리자 화면을 열려면, 먼저 실행 중인 검은 창을 닫고 다시 실행하세요.)"
    Start-Process $url
    Start-Sleep -Seconds 3
    exit 0
}

$types = @{
    '.html' = 'text/html; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'; '.css' = 'text/css; charset=utf-8'
    '.json' = 'application/json; charset=utf-8'; '.txt' = 'text/plain; charset=utf-8'; '.svg' = 'image/svg+xml'
    '.png' = 'image/png'; '.jpg' = 'image/jpeg'; '.jpeg' = 'image/jpeg'; '.webp' = 'image/webp'; '.ico' = 'image/x-icon'
    '.woff' = 'font/woff'; '.woff2' = 'font/woff2'; '.mp4' = 'video/mp4'
}

Write-Host ""
Write-Host "  팔라티노 멤버스 관리자 화면이 열렸습니다:  $url"
Write-Host "  관리자 화면을 쓰는 동안 이 창을 닫지 마세요. 다 쓰면 이 창을 닫으면 됩니다."
Write-Host ""
Start-Process $url

while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $res = $ctx.Response
    try {
        $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
        if ($path -eq '/') {
            $res.StatusCode = 302
            $res.RedirectLocation = '/admin/'
            continue
        }
        $full = [IO.Path]::GetFullPath((Join-Path $root ($path.TrimStart('/') -replace '/', '\')))
        if (-not $full.StartsWith($root, [StringComparison]::OrdinalIgnoreCase)) {
            $res.StatusCode = 404
            continue
        }
        if (Test-Path -LiteralPath $full -PathType Container) {
            if (-not $path.EndsWith('/')) {
                $res.StatusCode = 301
                $res.RedirectLocation = $path + '/' + $ctx.Request.Url.Query
                continue
            }
            $full = Join-Path $full 'index.html'
        }
        if (-not (Test-Path -LiteralPath $full -PathType Leaf)) {
            $res.StatusCode = 404
            $full = Join-Path $root '404.html'
        }
        $bytes = [IO.File]::ReadAllBytes($full)
        $ext = [IO.Path]::GetExtension($full).ToLower()
        $res.ContentType = if ($types.ContainsKey($ext)) { $types[$ext] } else { 'application/octet-stream' }
        $res.Headers.Add('Cache-Control', 'no-cache')
        $res.ContentLength64 = $bytes.Length
        $res.OutputStream.Write($bytes, 0, $bytes.Length)
    } catch {
        try { $res.StatusCode = 500 } catch {}
    } finally {
        $res.Close()
    }
}
