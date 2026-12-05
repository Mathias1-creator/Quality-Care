# Quality Care Landscape — Website

Static HTML/CSS/JS site, ready for GitHub Pages.

## Swapping in photos
Every image spot is a placeholder like:
```html
<div class="ph" role="img" aria-label="Flagstone patio ..."><span>Flagstone photo</span></div>
```
Put the photo in `assets/img/` and replace the `<span>…</span>` with
`<img src="assets/img/flagstone.jpg" alt="Flagstone patio ...">` (keep the alt text descriptive).

## Reviews
In `index.html`, search for `REVIEW 1` / `REVIEW 2` / `REVIEW 3` and replace the placeholder quote, name and city with real reviews.
