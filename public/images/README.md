# Images Folder

Put your portfolio images here!

## How to Use

1. **Add your images** to this folder (e.g., `artwork1.jpg`, `photo2.png`, etc.)

2. **Reference them in `src/data/portfolioData.js`** like this:

```javascript
{
  id: 1,
  image: "/images/artwork1.jpg",  // Note: starts with /images/
  caption: "Your caption here",
  title: "Artwork Title"
}
```

## Tips

- Supported formats: `.jpg`, `.jpeg`, `.png`, `.gif`, `.webp`
- Use descriptive filenames (e.g., `sunset-painting-2024.jpg`)
- Keep file sizes reasonable (under 2MB per image for faster loading)
- You can organize into subfolders if you want (e.g., `/images/paintings/`, `/images/photos/`)

## Example Structure

```
public/
  images/
    artwork1.jpg
    artwork2.jpg
    painting1.png
    photo1.jpg
    ...
```

Then in your `portfolioData.js`:
```javascript
image: "/images/artwork1.jpg"
image: "/images/painting1.png"
```

