# 🚀 Netlify Se Website Deploy Karo (Sabse Easy!)

## Tarika 1: Netlify Drag & Drop (No Command Line!)

### Step 1: Folder Ready Karo
1. `E:\l\anime-love-website` folder ko open karo
2. Saari files dekh lo

### Step 2: Netlify Pe Jao
1. Browser mein jao: https://app.netlify.com/drop
2. Koi account nahi chahiye!

### Step 3: Folder Drag Karo
1. Poora `anime-love-website` folder ko 
2. Browser window mein DRAG & DROP karo
3. Bas! Upload hoga automatically

### Step 4: Link Mil Gaya! 🎉
- Instantly link milega: `https://random-name-123.netlify.app`
- Permanent link hai
- QR code page: `https://random-name-123.netlify.app/pages/share.html`

---

## Tarika 2: Netlify CLI (Command Line)

```powershell
# Install Netlify CLI (ek baar)
npm install -g netlify-cli

# Deploy karo
cd e:\l\anime-love-website
netlify deploy

# Follow prompts:
# - "Create & configure a new site" select karo
# - Site name do (optional)
# - Publish directory: . (dot)

# Production deploy
netlify deploy --prod
```

---

## Tarika 3: GitHub Pages (Agar GitHub use karna hai)

Main tumhare liye exact commands likhta hoon:

```powershell
cd e:\l\anime-love-website

# Git setup
git init
git add .
git commit -m "Add anime love website"

# GitHub pe push (YOUR-USERNAME apna username se replace karo)
git remote add origin https://github.com/YOUR-USERNAME/anime-love-website.git
git branch -M main
git push -u origin main
```

**Phir:**
1. GitHub.com pe repository jao
2. Settings → Pages
3. Source = main branch
4. Save

**Link milega:** `https://YOUR-USERNAME.github.io/anime-love-website/pages/index.html`

---

## 🎯 Meri Recommendation:

✨ **Netlify Drag & Drop** use karo (Tarika 1)
- Sabse easy
- Account bhi optional
- Instant link
- GitHub ki zarurat nahi

**Try karo:** https://app.netlify.com/drop

Agar koi problem ho to batao, main help karunga! 💪
