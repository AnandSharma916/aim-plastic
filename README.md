# Aim Plastic website

Next.js, Three.js, GSAP and Lenis.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

- `src/lib/site.ts`: all contact details, product text and FAQs. Edit content here.
- `src/lib/granules.ts`: the 3D granules and the shapes they form.
- `src/components/banner.tsx`: homepage banner slider.
- `src/components/scene.tsx`: 3D granules driven by scroll.
- `src/components/line.tsx`: scroll-driven walk along the plant.
- `src/components/motion.tsx`: scroll effects, switched on with `data-*` attributes.
- `src/app/globals.css`: base, header, banners. `sections.css`: large sections. `pages.css`: inner pages, form, footer, floating icons.

The enquiry form emails the plant through Resend (`src/app/actions.ts`). Copy `.env.example` to `.env.local` and add the API key. Set the same variables on the live host. Visitors can also send the details on WhatsApp.

## Images

- `public/img/banner`: 3D renders made for this site, except `oem.jpg` (client photo).
- `public/img/use`: CC0 photos from StockSnap and rawpixel.
- Everything else comes from the client's current website.
