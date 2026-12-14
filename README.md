# Veyron Soft Website

Source code of [veyronsoft.com](https://veyronsoft.com), a website in Turkish, English and German. Designed and developed by Baran Yıldız.

## Features

- Separate pages and URLs for each language, with `hreflang`, sitemap and structured data
- Responsive layout
- Contact form with e-mail verification by 6-digit code, rate limiting and spam protection
- Optional Google Analytics and Google Ads tracking, configured through environment variables

## Technologies

Next.js, React, TypeScript, Tailwind CSS, Nodemailer. The live site is hosted on Netlify.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The contact form needs the SMTP settings and `OTP_SECRET` in `.env.local`.

The background video of the live site is not included in this repository.
