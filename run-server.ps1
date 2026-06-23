$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
Get-Content -Raw server.mjs | node --input-type=module -
