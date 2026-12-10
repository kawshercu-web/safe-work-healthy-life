# Safe Work Healthy Life

Responsive bilingual (বাংলা / English) static course showcase with a small content manager. The design and helmet/shield mark are original placeholders for this site. Replace the mark with brand artwork you are authorized to use if you have an official channel logo.

## Preview

- Open `index.html` to view the site. Use the `EN` / `বাংলা` button in the header to switch languages.
- Open `admin.html` (also linked in the footer) to edit course modules and the YouTube video list.
- YouTube cards currently link directly to six videos visible on the Safe Work Healthy Life channel, and thumbnails load from YouTube.

## Admin panel: save and publish edits

1. Edit course and video fields at `admin.html`; changes save in the current browser's local storage.
2. Click **JSON ডাউনলোড করুন** to export the updated `content.json` file.
3. Upload that file to the root of the GitHub repository, replacing the existing `content.json`, then commit the change. The public website will load the updated catalog after deployment.

This lightweight admin page is a local content editor, not a secure server admin. It has no user accounts, password protection, shared database, order management or payment processing. Local storage only affects the browser where changes were made. For a real multi-admin dashboard and e-commerce, connect a managed CMS/LMS or a backend with authentication and a payment provider. Do not put passwords, API secrets or payment details in these static files.

## Publish free with GitHub Pages

1. Create a GitHub repository named `safe-work-healthy-life`. On GitHub Free, Pages is available for public repositories.
2. Upload all website files and the `assets` folder to the repository root. Keep `index.html`, `content.json`, `styles.css`, `extras.css`, `script.js`, `admin.html`, `admin.css` and `admin.js` at the root.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/(root)`, then save.
4. GitHub will show the public URL, usually `https://YOUR-USERNAME.github.io/safe-work-healthy-life/`. Check the page on phone and desktop after the first deployment.
5. To update public content later, export `content.json` from the admin panel and upload/commit the replacement file.

GitHub Pages serves static files. It does not itself provide course accounts, protected lessons, payment checkout or a learner database. You can use a free GitHub Pages address without purchasing a domain; registering a custom domain normally costs extra.

