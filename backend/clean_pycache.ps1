$BackendRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Get-ChildItem -LiteralPath $BackendRoot -Recurse -Force -Include "__pycache__", "*.pyc" | Remove-Item -Recurse -Force
