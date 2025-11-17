# 💖 Anime Love Story Website Template 💖

A beautiful, aesthetic, and romantic 5-page website template featuring anime themes, pastel colors, smooth animations, and interactive elements. Perfect for celebrating love, relationships, and cute anime aesthetics!

## 📁 Project Structure

```
anime-love-website/
├── pages/
│   ├── index.html          # Home Page - Hero section with animations
│   ├── story.html          # Our Story - Timeline layout with love quotes
│   ├── gallery.html        # Gallery - Masonry grid with hover effects
│   ├── plans.html          # Plans & Events - Countdown timer & future dreams
│   ├── contact.html        # Contact/Guestbook - Form with confetti effect
│   └── share.html          # 🆕 Share & QR Code Generator Page
├── css/
│   └── style.css           # All styles, animations, and responsive design
├── js/
│   └── script.js           # Interactive features, confetti, countdown timer
├── assets/                 # Assets folder for future use
├── share.ps1               # 🆕 PowerShell sharing helper script
├── START-AND-SHARE.bat     # 🆕 One-click start & share (double-click)
├── SHARING_GUIDE.md        # 🆕 Complete guide for sharing your website
└── README.md               # This file
```

## 🎨 Design Features

### Color Palette
- **Soft Pink**: #ffd6e8 - Primary accent color
- **Light Lavender**: #e8d5f2 - Secondary accent
- **Peachy**: #ffe5d9 - Warm tone
- **Mint**: #d6f5f0 - Cool tone
- **Dark Pink**: #ff8fab - Dark accent for text
- **Accent Purple**: #d4a5ff - Purple highlights

### Aesthetic Elements
✨ Soft pastel gradients everywhere  
✨ Rounded cards with gentle shadows  
✨ Floating animations for hearts  
✨ Smooth fade-in and slide animations  
✨ Glow effects on buttons and text  
✨ Anime couple images and GIFs  
✨ Animated stickers and heart animations  

## 🎬 Pages Overview

### 1. **Home Page** (`index.html`)
- Large hero section with romantic gradient background
- Floating hearts animation around main content
- Call-to-action buttons with glow effect
- Feature cards highlighting the website sections
- Cute anime love GIF section
- Inspiring message about love

**Key Features:**
- Smooth fade-in animations
- Hover bounce effects on buttons
- Floating background circles
- Navigation to other pages

### 2. **Our Story / About Page** (`story.html`)
- Timeline-style layout with 5 story chapters
- Cute anime couple images in each section
- Animated heartbeat icons next to titles
- Love quotes in each timeline item
- Smooth scroll reveal animations
- Decorative floating GIFs

**Key Features:**
- Alternating left-right timeline layout
- Hover effects on timeline cards
- Animated dots that pulse
- Smooth transitions between sections

### 3. **Gallery Page** (`gallery.html`)
- Masonry grid layout that adapts to screen size
- All provided anime pictures and GIFs included
- Hover zoom-in animation on images
- Pop-in hearts animation on hover
- Interactive sparkle effects
- Feature showcase of gallery items

**Key Features:**
- Dynamic heart pop animations
- Smooth image scaling
- Responsive grid layout
- Cute gallery statistics

### 4. **Plans & Events Page** (`plans.html`)
- Animated countdown timer (counts down to Valentine's Day)
- 6 cute plan cards with emoji icons
- Timeline of future memories
- Dream/promise visualization
- Real-time updating countdown
- Floating decorative GIFs

**Key Features:**
- Live countdown that updates every second
- Cute animated card effects
- Visual timeline of future plans
- Inspirational quotes about dreams

### 5. **Contact / Guestbook Page** (`contact.html`)
- Beautiful contact form with 3 fields
- Confetti burst effect on submit
- Success message pop-up
- Message inspiration section
- Alternative contact methods
- Cute GIF background elements

**Key Features:**
- Form validation
- Animated confetti effect (50+ particles)
- Automatic form reset after submission
- Floating heart GIFs in background
- Message ideas for inspiration

## 🎯 Animations Implemented

### CSS Keyframe Animations
```css
- float: Smooth vertical floating motion
- floatingHearts: Heart rise and fade animation
- fadeInDown: Content slides down while fading in
- fadeInUp: Content slides up while fading in
- slideInLeft/Right: Directional slide animations
- heartbeat: Pulsing heartbeat effect
- sparkle: Twinkling sparkle effect
- popHeart: Heart burst animation
```

### JavaScript Animations
- **Confetti Effect**: 50 colorful particles burst and fall
- **Heart Pops**: 5 hearts burst from cursor on gallery hover
- **Sparkles**: Random sparkles appear on mouse movement
- **Countdown Timer**: Real-time updating
- **Scroll Reveal**: Elements animate in as they enter viewport

## 🖼️ Media Used

### Anime Pictures (3)
1. `https://i.pinimg.com/564x/dc/b6/59/dcb65978033b1842bc6f1d26b2d590a9.jpg`
2. `https://i.pinimg.com/736x/89/ed/e3/89ede3ad5070f7c6be9ae9b3f78a8d06.jpg`
3. `https://i.ytimg.com/vi/JJA7UMsc6jg/maxresdefault.jpg`

### Anime Love GIFs (3)
1. `https://media.tenor.com/YhsJLpy4QIAAAAAj/anime-love.gif`
2. `https://i.pinimg.com/originals/dd/10/eb/dd10eb337856d14a8640828f99dd7a2f.gif`
3. `https://media.tenor.com/G6k-VUs9tS4AAAAM/love-anime.gif`

### Heart Stickers/Animations (3)
1. `https://media.tenor.com/l9GZszVwWXMAAAAM/pink-heart.gif`
2. `https://media.tenor.com/g_Ji4uYmQ88AAAAj/pink-hearts.gif`
3. `https://media.tenor.com/Y9ZpP63R1kQAAAAM/aesthetic-heart.gif`

## 📱 Responsive Design

The website is fully responsive with breakpoints at:
- **Desktop**: 1200px and above - Full layout
- **Tablet**: 768px - 1199px - Adjusted spacing
- **Mobile**: Below 768px - Compact layout
- **Small Mobile**: Below 480px - Minimal layout

All animations are optimized for smooth performance on all devices.

## 🚀 How to Use

1. **Open in Browser**: Simply open any HTML file in your browser
2. **Start with Home**: `pages/index.html` is the entry point
3. **Navigate**: Use the navigation bar to move between pages
4. **Interact**: Hover over images, buttons, and elements to see animations
5. **Submit Guestbook**: Fill out the form on the contact page to see confetti!

## 📲 Share Your Website with Others

### Quick Start (One-Click)
**Double-click** `START-AND-SHARE.bat` - This will:
- Start the website server
- Show your shareable URL
- Open the QR code generator page
- Display your local IP for WiFi sharing

### Method 1: Local Network (Same WiFi)
Perfect for sharing with friends/family in the same location:

```powershell
# Option A: Use the helper script
.\share.ps1

# Option B: Manual commands
npx serve -l 5000
ipconfig | findstr IPv4
# Share: http://YOUR-IP:5000
```

**Visit the QR Code page**: `http://localhost:5000/pages/share.html`
- Auto-generates QR code for your URL
- Copy/share links
- Social media sharing buttons
- Download QR code as image

### Method 2: Public Deployment (Permanent URL)

#### Netlify (Recommended - 1 minute)
```powershell
npm install -g netlify-cli
netlify deploy --prod
```
You'll get: `https://your-site.netlify.app`

#### Vercel
```powershell
npm install -g vercel
vercel --prod
```

#### GitHub Pages
1. Push to GitHub
2. Enable Pages in Settings
3. Get: `https://username.github.io/anime-love-website/`

### Method 3: Temporary Public Tunnel
Share localhost publicly without deployment:

```powershell
# Terminal 1: Start server
npx serve -l 5000

# Terminal 2: Create tunnel
npx localtunnel --port 5000
```

### Generate QR Codes
```powershell
# Command line
npm install -g qrcode
qrcode "http://your-url" -o qrcode.png

# Or use the built-in web page
# Visit: http://localhost:5000/pages/share.html
```

**See `SHARING_GUIDE.md` for complete instructions!**

## 💻 Browser Compatibility

- ✅ Chrome/Edge (Recommended - best animations)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers

*Animations may vary slightly between browsers. CSS animations and JavaScript effects are progressive enhancements.*

## 🎨 Customization Guide

### Change Colors
Edit the CSS variables at the top of `style.css`:
```css
:root {
  --soft-pink: #ffd6e8;
  --light-lavender: #e8d5f2;
  --peachy: #ffe5d9;
  --mint: #d6f5f0;
  /* ... etc */
}
```

### Change Images/GIFs
Replace the image URLs in each HTML file:
```html
<img src="YOUR_IMAGE_URL" alt="Description" />
```

### Adjust Animations Speed
Modify animation duration values in CSS:
```css
animation: float 8s ease-in-out infinite;
/* Change 8s to 6s for faster, 10s for slower */
```

### Customize Text
Edit all text content directly in the HTML files - it's all well-commented!

## 🎬 Animation Customization

### Speed Up/Slow Down
- Change `8s` to `6s` for 25% faster animations
- Change `8s` to `10s` for 25% slower animations

### Disable Animations
Add to CSS:
```css
* {
  animation: none !important;
}
```

### Adjust Glow Effects
Modify shadow values in `.cta-button:hover`:
```css
box-shadow: 0 15px 35px rgba(255, 105, 180, 0.4);
/* Increase 0.4 to 0.6 for stronger glow */
```

## 📊 File Sizes

- `style.css`: ~25 KB (all styles & animations)
- `script.js`: ~12 KB (interactivity)
- Total HTML: ~40 KB (5 pages)
- **No external dependencies** - Pure HTML/CSS/JavaScript!

## ✨ Special Features

1. **No Build Tools Required** - Just open the HTML files!
2. **Pure CSS & JavaScript** - No frameworks needed
3. **Mobile Optimized** - Works great on phones
4. **Fast Loading** - All resources load instantly
5. **SEO Ready** - Proper meta tags and structure
6. **Accessibility** - Semantic HTML throughout
7. **Dark Mode Ready** - Colors work well in both themes

## 🎭 Interactive Elements

### Buttons
- Smooth gradient backgrounds
- Shine effect on hover
- Lift animation when hovered
- Clickable navigation

### Forms
- Input focus glow effects
- Smooth field transitions
- Validation on submit
- Confetti celebration effect

### Images
- Zoom on hover
- Smooth transitions
- Shadow effects
- Pop animations

## 🔧 Technical Details

### CSS Features Used
- CSS Grid & Flexbox
- CSS Variables
- CSS Gradients
- CSS Animations & Keyframes
- CSS Transforms
- Backdrop filters
- Smooth scroll behavior

### JavaScript Features
- DOM Manipulation
- Event Listeners
- Animation API
- Timer/Countdown
- Form Validation
- Local calculations

## 📝 Notes

- All GIFs load from external sources (Tenor, Pinterest, YouTube)
- Form submission is simulated (no backend)
- Countdown timer counts to Valentine's Day
- All animations use CSS for smooth 60fps performance
- Website is self-contained - no npm packages needed

## 🎁 Perfect For

- 💕 Romantic couples websites
- 🎬 Anime fan communities
- 👰 Wedding announcements
- 💑 Anniversary celebrations
- 🎉 Love story blogs
- 📱 Social media links page
- 💌 Valentine's Day specials
- 🌹 Relationship milestones

## 📄 License

Free to use, modify, and share! Made with love and anime aesthetics.

---

**Made with 💖 for anime lovers and romantics everywhere**

Enjoy your beautiful love story website! ✨💕

*Version 1.0 | Last Updated: 2025*
