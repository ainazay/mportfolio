# Portfolio Editing Guide

## 🎯 Quick Start

All content is in **`src/data/portfolioData.js`** - this is the ONLY file you need to edit for content!

**NEW:** The site now has separate pages! About is on its own page (`/about`), and the Gallery is the main focus on the home page.

---

## 📝 How to Edit Each Section

### 1. **Hero Section** (Top of page)
Edit lines 2-12 in `portfolioData.js`:

```javascript
hero: {
  name: "Your Name",                    // Main name displayed
  title: "Creative Professional",        // Job title/role
  subtitle: "Artist | Designer | Creator", // Subtitle (use | to separate)
  description: "Your description here...", // Bio text
  image: "https://your-image-url.jpg",   // Profile photo URL
  cta: {
    primary: "View My Work",            // Left button text
    secondary: "Get In Touch"           // Right button text
  }
}
```

**Tips:**
- For images: Use a square image (400x400px works best)
- You can use Unsplash, Imgur, or any image hosting service
- Or put images in `public/` folder and use `/image-name.jpg`

---

### 2. **About Section** (Now on separate page - `/about`)
Edit lines 13-38:

```javascript
about: {
  title: "About Me",                     // Section heading
  description: "Your bio paragraph...",  // Main description
  image: "https://your-image-url.jpg",   // About section image
  
  timeline: [                            // Career/experience timeline
    {
      year: "2020",
      title: "Event Title",
      description: "What happened"
    },
    // Add more timeline items as needed
  ]
}
```

**Note:** The About section is now on its own page! Users click "About" in the navigation to see it.

**To add/remove timeline items:**
- Copy a timeline object `{ year: "...", title: "...", description: "..." }`
- Add it to the array (remember commas between items)
- Remove items by deleting them

---

### 3. **Skills Section**
Edit lines 40-46:

```javascript
skills: [
  { name: "Design", icon: "🎨", level: 90 },  // level is percentage (0-100)
  { name: "Photography", icon: "📸", level: 85 },
  // Add more skills or remove existing ones
]
```

**Tips:**
- Use emojis for icons (🎨 📸 ✏️ 💻 ✨ 🎯 🎭 🖼️ etc.)
- Or use text like "D" for Design
- `level` is the percentage shown (0-100)

**To add a skill:**
```javascript
{ name: "Your Skill", icon: "🎨", level: 85 },
```

---

### 4. **Gallery Section** (Main focus - scrollable image gallery)
Edit the `gallery` array (starts around line 48):

Each gallery item looks like this:
```javascript
{
  id: 1,                                    // Unique number (1, 2, 3, etc.)
  image: "https://image-url.jpg",           // Image URL
  caption: "Brief description...",           // Shown on hover/click
  title: "Artwork Title"                    // Optional title
}
```

**Features:**
- **Hover** over an image to see the caption
- **Click** an image to open full-screen lightbox
- Images are in a scrollable grid layout
- Perfect for showcasing lots of artwork/photos!

**To add an image:**
1. Copy an existing gallery item
2. Change the `id` to the next number
3. Update the `image`, `caption`, and `title`
4. Add it to the array

**To remove an image:**
- Just delete the entire object (including the comma before it)

**See `GALLERY_GUIDE.md` for detailed gallery editing instructions!**

---

### 5. **Contact Section**
Edit lines 98-109:

```javascript
contact: {
  title: "Let's Work Together",
  description: "Your contact message...",
  email: "your.email@example.com",
  phone: "+1 (555) 123-4567",
  social: {
    instagram: "https://instagram.com/yourhandle",
    twitter: "https://twitter.com/yourhandle",
    linkedin: "https://linkedin.com/in/yourhandle",
    behance: "https://behance.net/yourhandle"
  }
}
```

**Tips:**
- Remove social links you don't want by deleting the line
- Or set to `""` (empty string) to hide them
- Phone format: Use any format you like

---

## 🖼️ Adding Your Own Images

### Option 1: Use Online Images
- Upload to Imgur, Google Drive (make public), or any image host
- Copy the image URL
- Paste in the `image` field

### Option 2: Use Local Images
1. Create a `public` folder in the project root
2. Put images there (e.g., `public/mom-photo.jpg`)
3. Reference as: `image: "/mom-photo.jpg"`

---

## 🎨 Quick Customization Tips

### Change Colors
Edit `tailwind.config.js` - the `primary` colors section

### Change Fonts
Fonts are loaded in `index.html` - you can change the Google Fonts link

### Change Animations
All animations are in the component files in `src/components/`

---

## ✅ After Editing

1. Save the file (`Cmd+S` or `Ctrl+S`)
2. The page will auto-refresh in your browser
3. Check your changes!

---

## 🚀 Ready to Deploy?

1. Run `npm run build`
2. Upload the `dist` folder to Netlify/Cloudflare/Vercel
3. Done!

