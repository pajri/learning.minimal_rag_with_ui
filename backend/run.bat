@echo off
cd /d "%~dp0"
uvicorn api.main:app --log-level info
