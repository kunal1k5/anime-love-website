# Sharing Your Anime Love Website

## Option 1: Local Network Sharing (Free, Immediate)

### Step 1: Start the server
```powershell
cd e:\l\anime-love-website
npx serve -l 5000
```

### Step 2: Get your local IP address
```powershell
ipconfig | findstr IPv4
```
Look for something like `192.168.x.x`

### Step 3: Share the link
Your website will be accessible at:
- **On your computer**: `http://localhost:5000`
- **On same WiFi network**: `http://YOUR-IP:5000` (e.g., `http://192.168.1.100:5000`)

Anyone on the same WiFi can visit this URL!

---

## Option 2: Deploy Online (Free, Public URL)

### Using Netlify (Recommended - Free & Easy)

1. **Install Netlify CLI**:
```powershell
npm install -g netlify-cli
```

2. **Deploy your site**:
```powershell
cd e:\l\anime-love-website
netlify deploy
```

3. **Follow the prompts**:
   - Login to Netlify (creates free account)
   - Create new site
   - Deploy directory: `.` (current directory)
   - You'll get a URL like: `https://random-name-123.netlify.app`

4. **For production deployment**:
```powershell
netlify deploy --prod
```

### Using Vercel (Alternative - Also Free)

1. **Install Vercel CLI**:
```powershell
npm install -g vercel
```

2. **Deploy**:
```powershell
cd e:\l\anime-love-website
vercel
```

### Using GitHub Pages (Free Static Hosting)

1. **Create a GitHub repository**
2. **Push your code**:
```powershell
cd e:\l\anime-love-website
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/anime-love-website.git
git push -u origin main
```

3. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Source: Deploy from branch `main`
   - Your site will be at: `https://YOUR-USERNAME.github.io/anime-love-website/`

---

## Option 3: Tunneling Services (Share Localhost Publicly)

### Using ngrok (Free)

1. **Download ngrok**: https://ngrok.com/download
2. **Start your local server**:
```powershell
cd e:\l\anime-love-website
npx serve -l 5000
```

3. **In another terminal, create tunnel**:
```powershell
ngrok http 5000
```

4. **Share the URL**: You'll get a public URL like `https://abc123.ngrok.io`

### Using LocalTunnel (Free, No Signup)

1. **Install**:
```powershell
npm install -g localtunnel
```

2. **Start server**:
```powershell
cd e:\l\anime-love-website
npx serve -l 5000
```

3. **Create tunnel**:
```powershell
lt --port 5000
```

You'll get a URL like `https://random-name.loca.lt`

---

## Generating QR Codes

### Method 1: Use the built-in QR generator page

I'll create a QR code generator page in your website:

```powershell
# Just open the website and navigate to the QR page (I'll create it below)
```

### Method 2: Online QR Generators

Once you have your URL, use any of these:
- **QR Code Generator**: https://www.qr-code-generator.com/
- **QR Code Monkey**: https://www.qrcode-monkey.com/
- **Free QR Code**: https://www.free-qr-code.com/

### Method 3: Command Line QR Generation

```powershell
# Install qrcode package
npm install -g qrcode

# Generate QR code for your URL
qrcode "http://your-url-here" -o qrcode.png

# Or create it as SVG
qrcode "http://your-url-here" -t svg -o qrcode.svg
```

---

## Quick Start Commands

### For local testing (same WiFi):
```powershell
cd e:\l\anime-love-website
npx serve -l 5000
ipconfig | findstr IPv4
# Share http://YOUR-IP:5000
```

### For public deployment (recommended):
```powershell
cd e:\l\anime-love-website
npx netlify-cli deploy --prod
# Or
npx vercel --prod
```

### For temporary public sharing:
```powershell
# Terminal 1
cd e:\l\anime-love-website
npx serve -l 5000

# Terminal 2
npx localtunnel --port 5000
```

---

## Security Notes

- **Local network**: Only accessible to devices on your WiFi
- **Tunneling services**: Anyone with the link can access (temporary)
- **Public deployment**: Anyone with the link can access (permanent)
- **Private**: Use password protection or authentication if needed

---

## Troubleshooting

**Port already in use?**
```powershell
# Use a different port
npx serve -l 3000
```

**Firewall blocking?**
- Allow Node.js through Windows Firewall
- Check your router settings

**QR code not working?**
- Make sure the URL is publicly accessible
- Test the URL in a browser first
- Ensure there are no typos
