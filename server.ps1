$basePath = 'd:\wx\xwechat_files\wxid_lxtftxws3it712_0f9a\msg\file\2026-07\new-main\new-main'
$mime = @{
    '.html' = 'text/html; charset=utf-8'
    '.js'   = 'application/javascript; charset=utf-8'
    '.css'  = 'text/css; charset=utf-8'
    '.json' = 'application/json; charset=utf-8'
    '.png'  = 'image/png'
    '.jpg'  = 'image/jpeg'
    '.svg'  = 'image/svg+xml'
    '.ico'  = 'image/x-icon'
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add('http://localhost:8000/')
$listener.Start()
Write-Host "Server started on http://localhost:8000/"

$pool = [RunspaceFactory]::CreateRunspacePool(1, 10)
$pool.Open()

while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $req = $ctx.Request
    $resp = $ctx.Response

    $path = $req.Url.LocalPath
    if ($path -eq '/') { $path = '/index.html' }
    $file = Join-Path $basePath $path.TrimStart('/')

    $ps = [PowerShell]::Create().AddScript({
        param($file, $resp, $mime, $reqUrl)
        try {
            if (Test-Path $file) {
                $data = [System.IO.File]::ReadAllBytes($file)
                $resp.ContentLength64 = $data.Length
                $ext = [System.IO.Path]::GetExtension($file).ToLower()
                $ct = $mime[$ext]
                if (-not $ct) { $ct = 'application/octet-stream' }
                $resp.ContentType = $ct
                $resp.OutputStream.Write($data, 0, $data.Length)
                Write-Host "200 $reqUrl"
            } else {
                $resp.StatusCode = 404
                Write-Host "404 $reqUrl"
            }
        } catch {
            Write-Host "ERR $reqUrl : $_"
            try { $resp.StatusCode = 500 } catch {}
        } finally {
            try { $resp.OutputStream.Close() } catch {}
        }
    })
    $ps.RunspacePool = $pool
    $ps.AddParameters(@{ file = $file; resp = $resp; mime = $mime; reqUrl = $req.Url.PathAndQuery })
    $null = $ps.BeginInvoke()
}