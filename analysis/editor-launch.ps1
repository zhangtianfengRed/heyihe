$ErrorActionPreference = 'Stop'
$editorRoot = $PSScriptRoot
$editorUrl = 'http://127.0.0.1:7467/level-editor.html'
function Test-EditorServer {
    try {
        $catalog = Invoke-RestMethod -Uri 'http://127.0.0.1:7467/api/editor/catalog' -TimeoutSec 2
        return ($catalog.Count -ge 105 -and $catalog[0].prefab -eq 'gameLvl1')
    } catch { return $false }
}
if (-not (Test-EditorServer)) {
    $editorNode = Join-Path $editorRoot 'runtime/node.exe'
    $editorServer = Join-Path $editorRoot 'recreation/serve.cjs'
    $editorProcess = Start-Process -FilePath $editorNode -ArgumentList @(('"' + $editorServer + '"'), '--offline', '--port', '7467') -WindowStyle Hidden -PassThru -RedirectStandardOutput (Join-Path $editorRoot 'evidence/server.log') -RedirectStandardError (Join-Path $editorRoot 'evidence/server-error.log')
    $editorReady = $false
    for ($editorAttempt = 0; $editorAttempt -lt 40; $editorAttempt++) {
        if (Test-EditorServer) { $editorReady = $true; break }
        if ($editorProcess.HasExited) { break }
        Start-Sleep -Milliseconds 250
    }
    if (-not $editorReady) { throw 'Local editor failed to start. See evidence/server-error.log; port 7467 may already be in use.' }
}
Start-Process $editorUrl
