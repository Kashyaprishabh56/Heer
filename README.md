# For Heer

A responsive, private-in-spirit love-letter website made with React, TypeScript, Vite, and Tailwind CSS. It includes every supplied photo, video, *Hawa Banke*, *Khaab*, a turnable diary, a personal letter, and a final proposal reveal.

## Open it locally

1. Open PowerShell in `E:\User\IT\Heer`.
2. Install the project once:

   ```powershell
   pnpm install
   ```

3. Run the site:

   ```powershell
   pnpm dev
   ```

4. Open the address Vite prints—normally [http://localhost:5173](http://localhost:5173). Press **Open your surprise** to allow the browser to start *Hawa Banke*.

To stop the server, return to that PowerShell window and press `Ctrl+C`.

## Verify it

```powershell
# Confirms each photo, video, and song is present and has a valid file signature.
pnpm test:media

# Installs Chromium once for the full browser suite.
pnpm exec playwright install chromium

# Tests the entry, routes, photos, videos, diary, letter, and final Khaab reveal.
pnpm test:e2e

# Creates the production-ready site in dist/.
pnpm build

# Serves that production build locally.
pnpm preview --host 127.0.0.1
```

## Publish with GitHub Pages

The included GitHub Actions workflow deploys automatically after a push to `main`. Create a new **public** GitHub repository (for example, `for-heer`), then run these commands from this folder after signing in to GitHub:

```powershell
git init
git add .
git commit -m "Create Heer surprise website"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/for-heer.git
git push -u origin main
```

In the repository’s **Settings → Pages**, select **GitHub Actions** as the publishing source if GitHub asks you to choose one. The action will display the exact public URL when it completes (normally `https://YOUR-GITHUB-USERNAME.github.io/for-heer/`).

## Important privacy and music note

Publishing a public Pages site makes the letter, photos, videos, and audio downloadable by anyone who finds the repository or URL. The site is designed to run locally too, which is the safer choice if the surprise should remain just between the two of you. Only publish music and media you have the right to redistribute.
