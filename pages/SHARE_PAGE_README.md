# 📱 Share Page - QR Code Generator

The `share.html` page is a built-in tool for sharing your website!

## Features

✨ **Auto QR Code Generation** - Instantly creates QR code for your URL  
📋 **Copy URL** - One-click copy to clipboard  
🌐 **Social Sharing** - WhatsApp, Telegram, Facebook, Twitter buttons  
💾 **Download QR** - Save QR code as PNG image  
📍 **Local IP Detection** - Shows your network IP automatically  
🎨 **Beautiful UI** - Matches the anime aesthetic theme

## How to Use

### Method 1: Direct Access
```powershell
cd e:\l\anime-love-website
npx serve -l 5000
# Visit: http://localhost:5000/pages/share.html
```

### Method 2: One-Click (Easiest!)
Double-click `START-AND-SHARE.bat` in the root folder

### Method 3: Via Helper Script
```powershell
.\share.ps1
# Choose option 4 for QR generation
```

## What It Does

1. **Detects Current URL** - Automatically finds your website's URL
2. **Generates QR Code** - Creates a scannable QR code in pink theme
3. **Provides Share Options** - Multiple ways to share
4. **Shows Instructions** - Deployment guides and local sharing tips

## Customizing URLs

The page auto-detects your URL, but you can:
- Enter any URL in the input field
- Click "Generate QR" to create code for that URL
- Download the generated QR code

## QR Code Styling

The QR code uses your website's color scheme:
- **Foreground**: #d946ef (magenta/pink)
- **Background**: #ffffff (white)
- **Size**: 300x300px
- **Border**: Pink border with rounded corners

## Social Share Buttons

### WhatsApp
Opens WhatsApp with pre-filled message

### Telegram
Opens Telegram share dialog

### Facebook
Opens Facebook sharer

### Twitter
Opens Twitter with pre-filled tweet

### Copy Link
Copies URL to clipboard

## Mobile Usage

Perfect for mobile devices:
- Responsive design
- Touch-friendly buttons
- QR code scanning ready
- Social app integration

## Example Workflow

**Sharing at an event**:
1. Start server with `START-AND-SHARE.bat`
2. Show QR code from share page
3. Others scan and visit instantly!

**Sharing online**:
1. Deploy to Netlify/Vercel
2. Visit share page with your deployed URL
3. Generate QR for permanent link
4. Use social buttons to broadcast

## Tips

💡 Generate QR before your event  
💡 Print QR code for physical sharing  
💡 Save QR as phone wallpaper for quick access  
💡 Use short URLs for better QR readability
