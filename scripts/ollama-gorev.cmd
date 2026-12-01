@echo off
chcp 65001 >nul
cd /d "%~dp0.."
"C:\Program Files\nodejs\node.exe" scripts\ollama-worker.mjs >> scripts\ollama-gorev.log 2>&1
