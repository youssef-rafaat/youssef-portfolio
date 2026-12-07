# Youssef Rafaat — portfolio

Personal portfolio for Youssef Rafaat, frontend developer (Angular).
Navy and terracotta, dark and light themes, hand-written CSS and vanilla JS with no build step.

## Structure

```
index.html      all sections: hero, work, about, experience, certificates, contact
styles.css      design tokens, layout, animations, responsive rules
app.js          theme toggle, scroll reveal, scroll spy, counters, certificate lightbox
assets/
  youssef.jpg   portrait
  certs/        the 11 certificates, one image per document
  projects/     screenshots of live work
```

## Running locally

Any static server works:

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Notes

- Theme is saved in `localStorage` (`yr-theme`) and applied before first paint.
- Certificate images were rendered from the original PDFs, so the gallery shows the real documents.
- All project links point at live deployments.
