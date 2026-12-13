# Boss Club Frenchies website

A static one-page site for Boss Club Frenchies, ready for GitHub Pages.

## What's in here

```
index.html                 the page
css/styles.css             fonts, hover effects, mobile layout, form tabs
js/main.js                 mobile menu, application-form tabs, form sending
assets/images/             logo, favicon and all photos
.nojekyll                  tells GitHub Pages to serve files as-is
```

## Publish on GitHub Pages

1. Create a new repository on GitHub, for example `bossclubfrenchies`.
2. Upload everything in this folder to the repository's main branch, keeping the folders as they are. Upload `.nojekyll` too.
3. In the repository, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. After a minute or two the site will be live at `https://<your-username>.github.io/bossclubfrenchies/`.

To use a custom domain such as `bossclubfrenchies.com`, add it under **Settings → Pages → Custom domain** and point the domain's DNS at GitHub Pages.

## Replace the placeholder photos

Every photo is a cartoon placeholder marked "PLACEHOLDER". To use a real photo, save it with the **same file name** in `assets/images/` and upload it over the old one. Nothing in the code needs to change.

| File | Where it shows | Best shape |
|---|---|---|
| `hero.jpg` | Top of the page | Tall, 4 × 5 |
| `about-damien.jpg` | "Welcome to the club" | Square |
| `dam.jpg`, `sire.jpg` | The Parents | Wide, 16 × 11 |
| `senior-1.jpg` … `senior-3.jpg` | Senior Rescue cards | Square |
| `youtube-thumbnail.jpg` | Watch the Club (large) | 16 × 9 |
| `tiktok-1.jpg` … `tiktok-3.jpg` | Watch the Club (small) | Tall, 3 × 4 |
| `logo.jpg` | Menu, hero badge, footer | Square |

Keep photos under about 300 KB each (about 1600 px on the long side) so the page loads quickly.

## Connect the application form

GitHub Pages can't receive form submissions by itself, so the form is set up for **Formspree** (free plan available):

1. Sign up at formspree.io and create a new form. Use the email address where applications should go.
2. Copy the form's ID, the part after `/f/` in the endpoint, for example `xyzabcd`.
3. In `index.html`, find `https://formspree.io/f/YOUR_FORM_ID` and replace `YOUR_FORM_ID` with the ID.

Each submission includes an **inquiry_type** field (Puppy waitlist, Adopt / foster a senior, or Rehome my dog), so you can tell requests apart. Until the ID is added, the form shows a note instead of sending.

## Things still to fill in

Search `index.html` for `[` to find every placeholder in square brackets, such as prices, dog names, test results, litter dates, phone, email and reviews.
