# Growth Engine website

A simple one-page website built with React and Vite. No backend or database.

## 1. Preview on your computer

1. Install Node.js (version 18 or newer, the LTS version) from https://nodejs.org
2. Open a terminal inside this folder.
3. Run:

   ```
   npm install
   npm run dev
   ```

4. Open the address it prints (usually http://localhost:5173).

To test the final production build: `npm run build` and then `npm run preview`.

## 2. Add or change gallery media and brand logos

Everything is in `src/content.js`:

- **Brands (logos only):** put the logo in `public/media/logos/` and add a line to `brands`.
- **Reels and ads (phone frames):** put the file in `public/media/gallery/` and add a line to `reels`.
- **Product shots (scrapbook board):** same folder, add a line to `scraps`.

Use paths like `media/gallery/my-file.webp` (no leading slash). Keep photos under about
300 KB (WebP or JPG) and videos as vertical MP4 under about 8 MB. The small tag on each
item (for example "Product Shot") is just a label: change it to whatever is accurate.

## 3. Deploy on Netlify

**Easiest (drag and drop)**

1. Run `npm install` then `npm run build`. This creates a `dist` folder.
2. Go to https://app.netlify.com/drop and drag the `dist` folder onto the page.

**Recommended (updates automatically)**

1. Upload this project to a GitHub repository (do not upload `node_modules` or `dist`).
2. In Netlify: Add new site > Import an existing project > choose your repository.
3. Netlify reads `netlify.toml`, so the settings are already correct
   (build command `npm run build`, publish directory `dist`). Click Deploy.

## Where to edit things

- Text, links, services, projects: `src/content.js`
- Colors and spacing: `src/styles.css` (colors are at the top under `:root`)
- Page sections: `src/components/`
