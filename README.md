# SC Detailing website

Plain HTML, CSS and JS. No build step.

- `index.html` home page, `enquire.html` booking/enquiry page
- `assets/` CSS, JS and images

## Deploy to Cloudflare Pages
1. Push this folder to a GitHub repo (files in the repo root).
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git.
3. Pick the repo. Framework preset: None. Build command: leave blank. Output directory: `/`.
4. Deploy. Add a custom domain under Custom domains.

## Before launch
- Form: set `data-endpoint` on the `<form>` in `enquire.html` to a Formspree/Web3Forms URL. Until then it opens a pre-filled text message.
- Add the live domain to a canonical tag and make `og:image` an absolute URL.
- Add opening hours, confirm prices and service area (see the checklist in the reply).
- Add more photos to `assets/img/` and into the "Our work" section.
