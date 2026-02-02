# Vitamins & Supplements PLP

A simple, SEO-optimized product listing page built with Next.js. This was put together to demonstrate core e-commerce frontend practices with a focus on performance and accessibility.

## Quick Start

1. Clone the repo and install deps:

   ```bash
   git clone https://github.com/MaitriGurey/ecommerce-plp-seo.git
   cd ecommerce-plp-seo
   npm install
   ```

2. Fire up the dev server:

   ```bash
   npm run dev
   ```

3. Head to [localhost:3000](http://localhost:3000) and you'll see the product grid.

## What I Built

### The Tech Stack

Went with **Next.js 14** and its App Router because it's perfect for static sites that need to be fast and SEO-friendly. TypeScript for type safety, and kept styling simple with tailwindCSS since this is a demo.

### Product Listing

- Clean grid layout that works on mobile and desktop
- Each product card shows image, name, price, and a short description
- Basic price filtering via URL params – keeps it shareable
- Links to individual product pages

### SEO

- Proper semantic HTML with headings, articles, etc.
- Meta tags and Open Graph for social sharing
- JSON-LD structured data for search engines
- Clean URLs that make sense

### Performance

- Images are lazy-loaded to keep initial load fast
- Static generation means quick TTFB
- Minimal JS bundle

### Accessibility

- Alt text on images
- Keyboard navigation works
- Decent color contrast

## Why This is SEO-Friendly

I have encountered a common problem with SPAs that look great but get buried by search engines. This setup avoids that by:

- Rendering content on the server so crawlers can read it immediately
- Using semantic markup that clearly structures the page
- Adding schema.org data to help Google understand what we're selling
- Keeping URLs descriptive and user-friendly

## Scaling to 100k Products

For a real catalog that size, I'd definitely need:

- A proper database instead of JSON
- Pagination to break up the results
- API routes for dynamic filtering
- Maybe some caching layer like Redis
- CDN for images

## Common SEO Mistakes I've Seen

- Search engines can't run your JavaScript
- To add basic meta tags
- Image optimization and alt text
- Structured data for rich snippets
- Mobile responsiveness

## SSR vs SPA for SEO

Client-side React apps are great for interactivity but terrible for SEO – crawlers see empty pages. SSR/SSG gives you the best of both: fast initial loads and proper indexing.

## Measuring Success

In production, I'd track:

- Organic search traffic and conversions
- Core Web Vitals in Search Console
- Lighthouse scores
- Rich snippet appearances

## Performance Notes

LCP gets hit by slow images or heavy above-the-fold content. CLS happens when stuff shifts around like images loading without dimensions. I have kept both in check here with lazy loading and fixed layouts.
