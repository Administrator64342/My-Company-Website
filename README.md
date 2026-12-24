# Company website

    site/
      index.html  manifest.json  sw.js  README.md
      icons/  icon.svg  icon-192.png  icon-512.png

## Update details
Edit SITE_CONFIG in index.html. Get a free access key at web3forms.com and paste it in web3formsKey.
Social links left as '' stay hidden. For a new logo, add it to icons/ and set SITE_CONFIG.logo.
Also change by hand: <title> and og: tags in index.html (for Google and link previews),
manifest.json names, the icon files, and VERSION in sw.js.

## Offline (PWA)
The first online visit saves the page, icons and Tailwind. Later visits work offline; the form needs internet.
Install: Android/desktop Chrome menu > Install app. iPhone Safari: Share > Add to Home Screen.

## Deploy
1. Create a repository on github.com.
2. Upload the CONTENTS of this folder to the repository root, or run:
   git init && git add . && git commit -m "Website" && git branch -M main
   git remote add origin https://github.com/YOURNAME/REPO.git && git push -u origin main
3. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git > select the repository.
4. Framework preset: None. Build command: empty. Output directory: /
5. Save and Deploy. Every later push deploys automatically. Add your domain under Custom domains.
