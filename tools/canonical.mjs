// =============================================================================
// canonical.mjs — each page of the website names its one true address
// -----------------------------------------------------------------------------
// The same page can be reached at several addresses (learn/x and learn/x.html,
// app/ and app/index.html, and the app again as the file in download/). A
// <link rel="canonical"> in the page tells search engines which address to
// list, so they do not treat the others as copies. tools/build.mjs adds it to
// every page it writes; tools/tests/canonical.test.js checks the addresses.
// =============================================================================

/**
 * The address a page should be listed under.
 *   rel        the file inside the website, e.g. 'learn/x.html'
 *   site       the website's address, e.g. 'https://mechsim.dev/'
 *   sameAs     files that are a copy of another page: { 'download/LinkLab.html': 'app/' }
 */
export function canonicalAddress(rel, site, sameAs = {}) {
  const root = site.replace(/\/$/, '');
  const page = rel in sameAs ? sameAs[rel] : rel.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
  return `${root}/${page}`;
}

/** The page with its canonical link added (unchanged if it has one, or is not a full page). */
export function withCanonical(html, rel, site, sameAs = {}) {
  if (!site || /<link rel="canonical"/.test(html) || !html.includes('</head>')) return html;
  return html.replace('</head>', () => `<link rel="canonical" href="${canonicalAddress(rel, site, sameAs)}">\n</head>`);
}
