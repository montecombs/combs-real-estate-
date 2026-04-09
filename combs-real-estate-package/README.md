# Combs Real Estate & Holding Website

This is a deployable Next.js website package for your real estate business.

## What is included
- Next.js app router project
- Tailwind CSS styling
- Homepage based on your current canvas website
- Contact form with Formspree support
- Mailto fallback if Formspree is not configured

## Before deployment
Update these values:
1. Website text in `app/page.tsx`
2. Business email in `.env.local`
3. Property photos and branding assets in `public/`

## Local setup
```bash
npm install
npm run dev
```
Then open `http://localhost:3000`

## Deploy to Vercel
1. Create a GitHub repository
2. Upload this project to GitHub
3. Go to Vercel and import the repository
4. Add environment variables from `.env.example`
5. Deploy

## Environment variables
Create a `.env.local` file using this template:
```bash
NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
NEXT_PUBLIC_BUSINESS_EMAIL=your@email.com
```

## Contact form behavior
- If `NEXT_PUBLIC_FORMSPREE_ENDPOINT` is configured, inquiries are sent through Formspree.
- If not, the form opens the visitor's email app addressed to `NEXT_PUBLIC_BUSINESS_EMAIL`.

## Recommended next edits
- Add your real phone number and contact email
- Replace placeholder property cards with real listings
- Add hero and property photography
- Add your logo and brand colors
- Add social links if desired
