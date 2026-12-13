import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { business } from './src/content/business';

const OWNER = 'saiharshilk';
const REPO = 'el-tapatio-nashville';
export const SITE_URL = `https://${OWNER}.github.io/${REPO}/`;

/** Injects SEO tags driven by business.ts — including the noindex flag. */
function businessHead(): Plugin {
  return {
    name: 'business-head',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
      const b = business;
      const robots = b.isApprovedByOwner ? '' : '<meta name="robots" content="noindex" />';
      const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Restaurant',
        name: b.name,
        url: SITE_URL,
        telephone: b.phone.e164,
        servesCuisine: 'Mexican',
        priceRange: b.priceRange.label,
        image: `${SITE_URL}og-image.png`,
        hasMap: b.links.googleMaps,
        address: {
          '@type': 'PostalAddress',
          streetAddress: b.address.street,
          addressLocality: b.address.city,
          addressRegion: b.address.region,
          postalCode: b.address.postalCode,
          addressCountry: b.address.country,
        },
        geo: { '@type': 'GeoCoordinates', latitude: b.geo.lat, longitude: b.geo.lng },
        acceptsReservations: false,
        ...(b.orderLinkConfirmed ? { menu: b.links.order } : {}),
      };
      return html
        .replace('<!--ROBOTS-->', robots)
        .replaceAll('%SITE_URL%', SITE_URL)
        .replace('<!--JSONLD-->', `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`);
      },
    },
  };
}

// GitHub Pages serves this project at https://OWNER.github.io/el-tapatio-nashville/
export default defineConfig({
  base: `/${REPO}/`,
  plugins: [react(), businessHead()],
  build: {
    target: 'es2020',
    // three.js is only loaded lazily with the hero scene
    chunkSizeWarningLimit: 1200,
  },
});
