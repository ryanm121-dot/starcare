# Star Care Website - Latest Live Ready Package

This is the latest Star Care website package.

Includes:
- New STAR CARE INC. header logo image at `public/star-care-logo.webp`
- Chatbot removed
- Fast Request form removed
- Appointment section simplified to: Call the office + Prepare forms
- Email option removed from the appointment request section
- Fillable PDFs in `public/forms/`
- Vercel/Tailwind build fix included
- Review links updated
- Google Maps link included

## Vercel Settings

Use these exact settings in Vercel:

- Framework Preset: Vite
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`
- Root Directory: `./`

## Files that must be at the project root

- `package.json`
- `vite.config.js`
- `index.html`
- `src/`
- `public/`

## Form test after deploy

After deployment, test this direct URL:

`https://your-site.vercel.app/forms/welcome-form-fillable.pdf`

If it opens, the form buttons should work.

## Domain setup

In Vercel, go to Project Settings -> Domains and add:

- `starcareinc.com`
- `www.starcareinc.com`

Then update DNS where the domain is managed using the records Vercel gives you.
