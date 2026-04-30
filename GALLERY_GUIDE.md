# 🖼️ Gallery Editing Guide

## How to Add/Edit Gallery Images

All gallery images are in **`src/data/portfolioData.js`** in the `gallery` array.

### Gallery Item Structure

Each image in the gallery has this format:

```javascript
{
  id: 1,                                    // Unique number (1, 2, 3, etc.)
  image: "https://your-image-url.jpg",      // Image URL
  caption: "Your caption text here...",     // Brief description (shown on hover/click)
  title: "Artwork Title"                    // Optional title
}
```

### Adding a New Image

1. Open `src/data/portfolioData.js`
2. Find the `gallery` array (starts around line 48)
3. Add a new object:

```javascript
{
  id: 13,  // Next number in sequence
  image: "https://your-image-url.jpg",
  caption: "Description of this artwork",
  title: "My Artwork Title"
}
```

4. Make sure to add a comma after the previous item!

### Editing an Image

- **Change the image:** Update the `image` URL
- **Change the caption:** Update the `caption` text
- **Change the title:** Update the `title` text (or remove it if you don't want a title)

### Removing an Image

Just delete the entire object (including the comma before it).

---

## Gallery Features

### Hover Effect
- When you hover over an image, you'll see:
  - The image zooms slightly
  - A dark overlay appears
  - The title and caption are displayed

### Click Effect
- When you click an image:
  - A full-screen lightbox opens
  - Shows the full-size image
  - Displays the title and caption below

### Layout
- The gallery uses a responsive grid:
  - 1 column on mobile
  - 2 columns on tablets
  - 3 columns on desktop
- Images automatically arrange in a masonry-style layout

---

## Tips

1. **Image URLs:** You can use:
   - Direct image URLs (from Imgur, Google Drive, etc.)
   - Local images in the `public/` folder (use `/image-name.jpg`)

2. **Image Sizes:** 
   - Works best with images that are at least 800px wide
   - Square or landscape images work well
   - Portrait images will be cropped to fit

3. **Captions:**
   - Keep captions brief (1-2 sentences)
   - They appear on hover and in the lightbox

4. **Titles:**
   - Optional - you can remove the `title` field if you don't want titles
   - Or leave it empty: `title: ""`

---

## Example: Adding 5 New Images

```javascript
gallery: [
  // ... existing images ...
  {
    id: 13,
    image: "https://images.unsplash.com/photo-1234567890",
    caption: "A beautiful sunset painting",
    title: "Sunset Dreams"
  },
  {
    id: 14,
    image: "https://images.unsplash.com/photo-0987654321",
    caption: "Abstract composition in blue",
    title: "Blue Abstract"
  },
  {
    id: 15,
    image: "https://images.unsplash.com/photo-1122334455",
    caption: "Portrait study in charcoal",
    title: "Portrait Study"
  },
  {
    id: 16,
    image: "https://images.unsplash.com/photo-5566778899",
    caption: "Landscape with mountains",
    title: "Mountain View"
  },
  {
    id: 17,
    image: "https://images.unsplash.com/photo-9988776655",
    caption: "Still life with flowers",
    title: "Floral Arrangement"
  }
]
```

---

## After Editing

1. Save the file
2. The page will auto-refresh (if dev server is running)
3. Or rebuild: `npm run build`


