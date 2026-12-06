# Oren Energy Service website

Marketing site for Oren Energy Service, built with React and Vite, following the Oren brand kit (black, white and gold; Archivo and IBM Plex; square corners).

## Pages

- **Home** – hero, how we work, services, promises, client sectors
- **Services** – six supply lines with specs, and the order process
- **Information** – who we are, beliefs, promises, compliance, FAQ
- **Contact us** – office details and a requirement form

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # serves the build on port 4173
```

## Editing content

- Company details, services, promises: `src/data.js`
  (phone, WhatsApp, email and address are **placeholders**, marked `PLACEHOLDER`)
- Brand colours, fonts and spacing: top of `src/index.css`
- Logos: `public/brand/`
- Background images: `public/images/` (`hero.jpg`, `about.jpg`, `cta.jpg`,
  `pipes.jpg`, `sea.jpg`, `city.jpg`, `crude.jpg`).
  These are AI-generated abstract textures; replace with real operations
  photography when available, keeping the same file names.

## Not done yet

- The contact form does not send email; connect it to an email service or backend.
- Confirm the "reply within 1 business day" and trade licence statements with the client.
# oren-site
