import type { MetadataRoute } from 'next';
import { SITE_DESCRIPTION, SITE_NAME } from '../lib/site';

/** /manifest.webmanifest — name, colours and icons for "Add to home screen". */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} (SIB°)`,
    short_name: 'SIB°',
    description: SITE_DESCRIPTION,
    start_url: '/',
    display: 'browser',
    background_color: '#F4F1EA',
    theme_color: '#3155FF',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
