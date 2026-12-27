# Neha Jha Digital Studio

A responsive, single-page digital agency website built with semantic HTML, modern CSS and vanilla JavaScript. The project is designed as a clear, polished internship portfolio piece; all featured projects and testimonial copy are explicitly presented as concepts or samples.

## Objectives

- Introduce the studio and its digital services.
- Showcase clearly labelled concept work without implying client commissions.
- Provide accessible navigation and a mobile-friendly layout.
- Demonstrate browser-side form validation without claiming to deliver enquiries.

## Features

- Responsive hero, about, services, portfolio, studio approach, sample feedback, contact and footer sections.
- Mobile navigation with keyboard dismissal, smooth anchor navigation and a back-to-top control.
- Portfolio category filters, scroll-reveal effects and reduced-motion support.
- Accessible required-field validation and an honest front-end-only contact form status.
- Local SVG project illustrations and favicon; search and Open Graph metadata; `robots.txt` and `sitemap.xml`.

## Technologies

- HTML5, CSS3 and vanilla JavaScript (no framework or build step).
- Google Fonts: DM Sans, Manrope and DM Serif Display. System sans-serif and Georgia fallbacks are used if the font service is unavailable.
- Inline vector iconography and locally stored SVG illustrations.

## Project structure

```text
neha-jha-digital-studio/
├── assets/
│   ├── icons/
│   │   └── favicon.svg
│   └── images/
│       ├── project-fieldnotes.svg
│       ├── project-goodthings.svg
│       ├── project-orbit.svg
│       └── project-sunday.svg
├── css/
│   └── style.css
├── js/
│   └── script.js
├── .gitignore
├── index.html
├── README.md
├── robots.txt
├── sitemap.xml
└── vercel.json
```

## Run locally

No package installation or compilation is required. Open `index.html` in a modern browser, or serve this folder with any static file server. For example, from this directory run `python -m http.server 8000` and visit `http://localhost:8000`.

The site uses relative asset paths and can be deployed as a static website. Google Fonts require an internet connection; the site remains readable with system fonts when offline.

## Contact form and studio details

The form validates name, email, optional phone number and message in the browser. It does **not** send, transmit or store enquiries. Connect a trusted form service or a backend before using it for real messages.

No business phone number, email address, WhatsApp number, social profile or production domain was provided. The WhatsApp action therefore leads to the contact form, social links currently point to platform homepages, and `robots.txt` / `sitemap.xml` use `example.com`. Replace these with verified studio details and the live domain before launch.

## Screenshots

Screenshots can be added here after opening the site at the target desktop and mobile widths.

## Deploy to Vercel

This is a static HTML/CSS/JavaScript site. It has no build step, package installation, server runtime or framework adapter. Vercel serves `index.html` and the relative `css/`, `js/` and `assets/` paths directly. `vercel.json` adds security response headers; the Content Security Policy permits only same-origin site files plus the Google Fonts stylesheet and font hosts.

### Configure the project

1. Use the directory containing `index.html` as the Vercel project root. If importing the parent internship repository, set **Root Directory** to `neha-jha-digital-studio`; if this folder is itself the repository root, use `.`.
2. Select **Other** as the Framework Preset. Leave Install Command and Build Command empty. Set Output Directory to `.` if Vercel asks for one.
3. Keep `vercel.json` in that root directory. No rewrites are required for this single-page site.

### Deploy only with approval

No Vercel deployment or GitHub repository change has been made as part of this preparation. A Vercel preview deployment is still a publication of the site. After approval, either import an approved Git repository in the Vercel dashboard or use the Vercel CLI from this directory:

```powershell
vercel
```

That creates a preview deployment. After reviewing it and approving production publication, run:

```powershell
vercel --prod
```

The Vercel CLI requires Node.js and Vercel account access; neither was available or used during this preparation.

### Production-domain checklist

The production hostname was not provided, so `example.com` is an intentional placeholder, not a deploy-ready domain. Before publishing:

1. Replace `example.com` in the canonical link, Open Graph and Twitter URL metadata, `robots.txt` and `sitemap.xml` with the actual Vercel production hostname (or approved custom domain).
2. Confirm that the absolute social preview image URL resolves. Some social platforms have limited SVG preview support; if needed, provide a PNG/JPEG preview image and update the Open Graph/Twitter image metadata.
3. Update the social profile destinations and provide verified studio contact details. Connect a backend/form service before enabling message delivery.
4. On the preview deployment, check the page title/description, canonical URL, social preview, security response headers, font loading, all CSS/JS/image URLs and layout at mobile and desktop widths.
5. Submit the production sitemap in Google Search Console after the final domain is active.

Do not treat the placeholder SEO URLs as final. No credentials, account access, domain, deployment or repository permissions are included.
