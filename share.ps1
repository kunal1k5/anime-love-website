# Anime Love Website - Quick Share Script
# This script helps you share your website with others

Write-Host "╔══════════════════════════════════════════════════════╗" -ForegroundColor Magenta
Write-Host "║   Anime Love Website - Sharing Helper              ║" -ForegroundColor Magenta
Write-Host "╚══════════════════════════════════════════════════════╝" -ForegroundColor Magenta
Write-Host ""

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptDir

Write-Host "Choose sharing method:" -ForegroundColor Cyan
Write-Host "1. 🏠 Local Network (same WiFi)" -ForegroundColor Yellow
Write-Host "2. 🌐 Public Tunnel (ngrok/localtunnel)" -ForegroundColor Yellow
Write-Host "3. 🚀 Deploy Online (Netlify)" -ForegroundColor Yellow
Write-Host "4. 📱 Generate QR Code only" -ForegroundColor Yellow
Write-Host ""

$choice = Read-Host "Enter choice (1-4)"

switch ($choice) {
    "1" {
        Write-Host "`n🏠 Starting Local Server..." -ForegroundColor Green
        
        # Get local IP
        $ipv4 = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object {$_.InterfaceAlias -notlike "*Loopback*" -and $_.IPAddress -like "192.168.*"}).IPAddress
        
        if ($ipv4) {
            Write-Host "`n✓ Your Local IP: $ipv4" -ForegroundColor Green
            Write-Host "`n📱 Share this URL with others on same WiFi:" -ForegroundColor Cyan
            Write-Host "   http://${ipv4}:5000" -ForegroundColor Yellow
            Write-Host "`n🔗 QR Code & Share Page:" -ForegroundColor Cyan
            Write-Host "   http://${ipv4}:5000/pages/share.html" -ForegroundColor Yellow
        } else {
            Write-Host "`n⚠️ Could not detect local IP" -ForegroundColor Red
            Write-Host "   Trying alternate method..." -ForegroundColor Yellow
            $ipv4 = (Get-NetIPConfiguration | Where-Object {$_.IPv4DefaultGateway -ne $null}).IPv4Address.IPAddress
            if ($ipv4) {
                Write-Host "   Found IP: $ipv4" -ForegroundColor Green
            }
        }
        
        Write-Host "`n🚀 Starting server on port 5000..." -ForegroundColor Green
        Write-Host "   Press Ctrl+C to stop" -ForegroundColor Gray
        Write-Host ""
        
        # Start server
        npx serve -l 5000
    }
    
    "2" {
        Write-Host "`n🌐 Choose tunnel service:" -ForegroundColor Cyan
        Write-Host "   1. LocalTunnel (no signup)" -ForegroundColor Yellow
        Write-Host "   2. ngrok (requires free account)" -ForegroundColor Yellow
        $tunnelChoice = Read-Host "Enter choice (1-2)"
        
        Write-Host "`n🚀 Starting local server..." -ForegroundColor Green
        Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$scriptDir'; npx serve -l 5000"
        
        Start-Sleep -Seconds 3
        
        if ($tunnelChoice -eq "1") {
            Write-Host "`n📡 Creating public tunnel with LocalTunnel..." -ForegroundColor Green
            Write-Host "   You'll get a public URL in a moment..." -ForegroundColor Gray
            Write-Host ""
            npx localtunnel --port 5000
        } else {
            Write-Host "`n📡 To use ngrok:" -ForegroundColor Yellow
            Write-Host "   1. Download from: https://ngrok.com/download" -ForegroundColor Gray
            Write-Host "   2. Sign up for free account" -ForegroundColor Gray
            Write-Host "   3. Run: ngrok http 5000" -ForegroundColor Gray
            Write-Host ""
            Read-Host "Press Enter to continue"
        }
    }
    
    "3" {
        Write-Host "`n🚀 Deploying to Netlify..." -ForegroundColor Green
        Write-Host "   This will create a permanent public URL" -ForegroundColor Gray
        Write-Host ""
        
        $hasNetlify = Get-Command netlify -ErrorAction SilentlyContinue
        
        if (-not $hasNetlify) {
            Write-Host "   Installing Netlify CLI..." -ForegroundColor Yellow
            npm install -g netlify-cli
        }
        
        Write-Host "`n   Starting deployment..." -ForegroundColor Green
        Write-Host "   Follow the prompts to login and deploy" -ForegroundColor Gray
        Write-Host ""
        
        netlify deploy
        
        Write-Host "`n✓ Deployment complete!" -ForegroundColor Green
        Write-Host "   To deploy to production, run: netlify deploy --prod" -ForegroundColor Yellow
    }
    
    "4" {
        Write-Host "`n📱 QR Code Generation Options:" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "Option 1: Use the built-in web page" -ForegroundColor Yellow
        Write-Host "   1. Start server: npx serve -l 5000" -ForegroundColor Gray
        Write-Host "   2. Visit: http://localhost:5000/pages/share.html" -ForegroundColor Gray
        Write-Host ""
        Write-Host "Option 2: Command-line QR generator" -ForegroundColor Yellow
        $url = Read-Host "   Enter URL to generate QR for"
        
        if ($url) {
            $hasQrcode = Get-Command qrcode -ErrorAction SilentlyContinue
            if (-not $hasQrcode) {
                Write-Host "   Installing qrcode package..." -ForegroundColor Yellow
                npm install -g qrcode
            }
            
            $outputFile = "anime-love-qr.png"
            Write-Host "   Generating QR code..." -ForegroundColor Green
            qrcode $url -o $outputFile
            Write-Host "   ✓ QR code saved to: $outputFile" -ForegroundColor Green
            
            # Open the file
            Start-Process $outputFile
        }
    }
    
    default {
        Write-Host "`n❌ Invalid choice" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "═══════════════════════════════════════════════════════" -ForegroundColor Magenta
Write-Host "For detailed instructions, see: SHARING_GUIDE.md" -ForegroundColor Cyan
Write-Host "═══════════════════════════════════════════════════════" -ForegroundColor Magenta
