# Boss Club Frenchies website

A static one-page site for Boss Club Frenchies, ready for GitHub Pages.

## What's in here

```
index.html                 the page
css/styles.css             fonts, hover effects, mobile layout, form tabs
js/main.js                 mobile menu, application-form tabs, form sending
assets/images/             logo, favicon and all photos
assets/videos/             opening intro (logo-intro.mp4) and holiday litter videos (holiday-1…8.mp4), each with a cover image (.jpg)
.nojekyll                  tells GitHub Pages to serve files as-is
```

## Publish on GitHub Pages

1. Create a new repository on GitHub, for example `bossclubfrenchies`.
2. Upload everything in this folder to the repository's main branch, keeping the folders as they are. Upload `.nojekyll` too.
3. In the repository, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. After a minute or two the site will be live at `https://<your-username>.github.io/bossclubfrenchies/`.

To use a custom domain such as `bossclubfrenchies.com`, add it under **Settings → Pages → Custom domain** and point the domain's DNS at GitHub Pages.

## Social links

Instagram, TikTok and YouTube are linked in the "Watch the Club" section and the footer:

- Instagram: https://www.instagram.com/bossclubfrenchies
- TikTok: https://www.tiktok.com/@bossclubfrenchies_media_
- YouTube: https://www.youtube.com/@bossclubfrenchiesnc

## Latest YouTube video

The large video in "Watch the Club" plays the channel's newest upload right on the page. When someone clicks it, the thumbnail turns into a YouTube player for the channel's uploads list (`UUcrw9m0lTSRP7E1OldHhohg`, from channel ID `UCcrw9m0lTSRP7E1OldHhohg`), so new uploads show up automatically. If JavaScript is off, the click opens the YouTube channel instead. The three small cards link to the newest TikToks, Instagram Reels and YouTube Shorts.

## Replace the photos

The holiday-litter gallery (`assets/images/gallery/puppy-1.jpg` … `puppy-8.jpg`) uses real photos of Damien's puppies; keep those photos in the gallery only. Every other photo is still a cartoon placeholder marked "PLACEHOLDER". To use a real photo, save it with the **same file name** in `assets/images/` and upload it over the old one. Nothing in the code needs to change.

| File | Where it shows | Best shape |
|---|---|---|
| `hero.jpg` | Top of the page (currently the logo on black) | Tall, 4 × 5 |
| `about-damien.jpg` | "Welcome to the club" | Square |
| `gallery/puppy-1.jpg` … `puppy-8.jpg` | Litters section gallery | Tall, 3 × 4 |
| `dam.jpg`, `sire.jpg` | The Parents | Wide, 16 × 11 |
| `senior-1.jpg` … `senior-3.jpg` | Senior Rescue cards | Square |
| `youtube-thumbnail.jpg` | Watch the Club (large), links to newest YouTube videos | 16 × 9 |
| `tiktok-1.jpg` | Watch the Club, links to newest TikToks | Tall, 3 × 4 |
| `tiktok-2.jpg` | Watch the Club, links to newest Instagram reels | Tall, 3 × 4 |
| `tiktok-3.jpg` | Watch the Club, links to newest YouTube Shorts | Tall, 3 × 4 |
| `logo.jpg` | Menu, hero badge, footer | Square |

Keep photos under about 300 KB each (about 1600 px on the long side) so the page loads quickly.

## Connect the application form

GitHub Pages can't receive form submissions by itself, so the form is set up for **Formspree** (free plan available):

1. Sign up at formspree.io and create a new form. Use the email address where applications should go.
2. Copy the form's ID, the part after `/f/` in the endpoint, for example `xyzabcd`.
3. In `index.html`, find `https://formspree.io/f/YOUR_FORM_ID` and replace `YOUR_FORM_ID` with the ID.

Each submission includes an **inquiry_type** field (Puppy waitlist, Adopt / foster a senior, or Rehome my dog), so you can tell requests apart. Until the ID is added, the form shows a note instead of sending.

## Opening intro

When the site opens, Damien's spinning logo video (`assets/videos/logo-intro.mp4`) plays full screen, then fades into the home page. It has no sound.
- Visitors can tap **Skip intro →** or press Esc to skip it.
- It plays once per visit. Moving around the site or reloading the page won't replay it until the browser is closed.
- It's skipped for visitors whose devices are set to reduce motion, and if the browser blocks the video.

## Holiday litter videos

The 8 holiday videos in the Litters section are in `assets/videos/`. They were shrunk from the originals (about 20–40 MB each) to 1–4 MB each, at 540 × 960, so they load quickly. They only download when someone taps play, and only one plays at a time. To swap one out, replace `holiday-N.mp4`, plus its cover image `holiday-N.jpg`, with a file of the same name.

## Page speed (lazy loading)

- The header logo and the top-of-page image load right away. Every other photo loads only as visitors scroll near it.
- Each holiday video's cover image is added only when its spot scrolls near the screen. The video itself downloads only when someone taps play.
- The intro video downloads only when the intro is actually going to play, so it's skipped on repeat visits and for reduce-motion settings.
- The YouTube player loads only after someone clicks the thumbnail.

## Things still to fill in

Search `index.html` for `[` to find every placeholder in square brackets, such as prices, dog names, test results, litter dates, phone, email and reviews.
