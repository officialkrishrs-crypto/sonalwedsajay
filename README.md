# Sonal & Ajay wedding invitation

A responsive static invitation site based on the supplied PDF. Open `index.html` locally or upload this folder to GitHub Pages or Cloudflare Pages.

## Before publishing

The supplied invitation's three designs are kept in `assets/` for visual fidelity. The pages remain responsive, the envelope opens to the invitation, and the reception page contains a working Google Maps link for Sai's Lotus Villa.

## GitHub Pages

1. Create a GitHub repository and upload these files at the repository root.
2. In **Settings → Pages**, deploy from the `main` branch and `/ (root)` folder.
3. Add `sonalwedsajay.com` in **Custom domain** and update the DNS records at the domain provider as GitHub shows.

## Cloudflare Pages

1. Create a Pages project and connect the GitHub repository, or upload this folder with Direct Upload.
2. Use the default static build settings (no build command; output directory is the project root).
3. Add `sonalwedsajay.com` under **Custom domains**. If the domain uses Cloudflare DNS, the required records are created automatically.
