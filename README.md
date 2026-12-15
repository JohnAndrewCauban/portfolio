# Media Drop-In Guide for John Andrew J. Cauban's Portfolio

Welcome! This directory is where you drop your project media (screenshots, screen recording videos, GIFs, and resume PDF) so they display directly in your portfolio.

---

## 📁 Folder Structure

```text
website/
├── photo/
│   └── andrew pfp.jpg             <-- Your profile photo (referenced directly)
├── assets/
│   ├── projects/                  <-- Drop your project screenshots/videos here
│   │   ├── zentrainer-preview.png (Battle Realms mod screenshot or GIF)
│   │   ├── zentrainer-demo.mp4    (Battle Realms gameplay trainer video)
│   │   ├── aercs-preview.png      (AERCS UI screenshot)
│   │   ├── aercs-demo.mp4
│   │   ├── servicenow-preview.png (Hotel Reservation System ServiceNow screenshot)
│   │   ├── servicenow-demo.mp4
│   │   ├── bandspace-preview.png  (BandSpace UI screenshot)
│   │   ├── bandspace-demo.mp4
│   │   ├── trancit-preview.png    (TranCIT transit guide screenshot)
│   │   └── trancit-demo.mp4
│   └── docs/                      <-- Drop your resume here
│       └── John-Andrew-Cauban-Resume.pdf
├── index.html
├── styles.css
└── script.js
```

---

## 🚀 How to Add Pictures / Screenshots

In `index.html`, find the project's `<div class="media-placeholder-card">` and simply replace the placeholder art with an `<img>` tag:

```html
<!-- Example for AERCS -->
<div class="media-pane active" id="aercs-preview">
  <img src="assets/projects/aercs-preview.png" alt="AERCS UI Preview" style="width: 100%; height: auto; display: block;" />
</div>
```

---

## 🎥 How to Add Videos / Screen Recordings

For local `.mp4` video recordings, find the `<div class="media-video-slot">` and replace it with:

```html
<!-- Local MP4 Video -->
<video controls style="width: 100%; border-radius: 8px;">
  <source src="assets/projects/aercs-demo.mp4" type="video/mp4" />
  Your browser does not support HTML5 video.
</video>
```

Or for a YouTube / Vimeo / Google Drive embed:

```html
<!-- Embedded Video / YouTube -->
<iframe width="100%" height="280" src="https://www.youtube.com/embed/YOUR_VIDEO_ID" frameborder="0" allowfullscreen></iframe>
```

---

## 📄 How to Update Your Résumé

Save your PDF resume to:
`assets/docs/John-Andrew-Cauban-Resume.pdf`

The download buttons on the site already link to this exact file name!
