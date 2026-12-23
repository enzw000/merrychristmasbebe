# Merry Christmas, My Love

A simple, romantic Christmas greeting website with falling snowflakes, sparkling stars, warm Christmas lights, and an interactive digital love letter.

## Personalize Your Letter

Everything you need to customize lives in one file:

**`src/data/letters.ts`**

Open it to easily change:
- The welcome greeting, subtitle, and button text (`greetingConfig`)
- The title, preview line, date label, greeting, paragraphs, closing, signature, and optional postscript of your letter (`letters`)
- The envelope style (`'cream'`, `'crimson'`, or `'evergreen'`)
- Optional background photo (`backgroundImage` and `backgroundOpacity`)

## Add Your Own Photo to the Letter

1. Drop your favorite photo into **`src/assets/photos/`** (for example: `photo1.jpg`).
2. Open **`src/data/letters.ts`** and uncomment the import line at the top:
   ```ts
   import photo1 from '../assets/photos/photo1.jpg';
   ```
3. Add `backgroundImage: photo1,` inside the letter object (and optionally adjust `backgroundOpacity`, e.g., `0.24`, so the photo peeks softly behind the handwriting).

Because the photo is imported from `src/assets/photos/`, Vite bundles it automatically so it loads properly on GitHub Pages.

## Run Locally

```bash
npm install
npm run dev
```

## Upload to GitHub & Publish on GitHub Pages

1. **Create a GitHub repository**
   - Go to [github.com](https://github.com) and click **New repository**.
   - Name it (for example, `christmas-gift`), keep it **Public** (required for free GitHub Pages), and click **Create repository**.

2. **Upload your project files**
   From inside this project folder, run:
   ```bash
   git init
   git add .
   git commit -m "Add Christmas love letters website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   git push -u origin main
   ```
   *(Replace `YOUR-USERNAME` and `YOUR-REPO-NAME` with your own.)*

3. **Turn on GitHub Pages**
   - On your repository page, click **Settings** → **Pages**.
   - Under **Build and deployment** → **Source**, choose **GitHub Actions**.

4. **Wait for automatic deployment**
   - Open the **Actions** tab to watch the included `.github/workflows/deploy.yml` workflow build and deploy your site (usually about 1 minute).
   - Once it turns green, go back to **Settings** → **Pages** to copy your live link and share it with her.

Every time you edit `src/data/letters.ts` and push to `main`, GitHub Pages will automatically rebuild and update your website.
