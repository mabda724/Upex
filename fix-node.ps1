$nodePath = "$env:TEMP\nodejs"
if (Test-Path "$nodePath\node.exe") {
  $env:Path = "$nodePath;$env:Path"
  Write-Host "✅ Node.js PATH fixed for this session"
  Write-Host "   Node: $(node --version)"
  Write-Host "   npm:  $(npm --version)"
} else {
  Write-Host "❌ node.exe not found at $nodePath"
}
