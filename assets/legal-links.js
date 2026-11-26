import { appPath } from './routing.js';

export const legalRoutes = [
  { id: 'privacy-policy', title: 'Privacy Policy' },
  { id: 'terms-of-use', title: 'Terms of Use' },
  { id: 'refund-policy', title: 'Refund Policy' },
];

export function legalLinks(base, current) {
  const links = legalRoutes.map(({ id, title }) => {
    const active = id === current ? ' aria-current="page"' : '';
    return `<a href="${appPath(base, `/${id}/`)}" data-static-page${active}>${title}</a>`;
  }).join('');
  return `<nav class="legal-links" aria-label="Legal">${links}</nav>`;
}
