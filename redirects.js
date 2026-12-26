import { trailingSlashRedirect } from './src/lib/posthogRelay.js'

const redirects = async () => {
  const internetExplorerRedirect = {
    destination: '/ie-incompatible.html',
    has: [
      {
        type: 'header',
        key: 'user-agent',
        value: '(.*Trident.*)', // all ie browsers
      },
    ],
    permanent: false,
    source: '/:path((?!ie-incompatible.html$).*)', // all pages except the incompatibility page
  }

  // Blog posts retired in favour of the /learn guide (or newer post) that
  // now carries their content. Exact paths only, no wildcards.
  const retiredBlogPosts = [
    { source: '/blog/latex-lists-itemize-enumerate-description', destination: '/learn/lists', permanent: true },
    { source: '/blog/italic-text-latex-bold-underlining', destination: '/learn/bold-italics-underline', permanent: true },
    { source: '/blog/latex-matrices-2x2-3x3-4x4-determinants', destination: '/learn/matrices', permanent: true },
    { source: '/blog/integrals-sums-limits-latex-guide', destination: '/learn/integrals-sums-limits', permanent: true },
    { source: '/blog/omega-symbol-latex-greek-letters', destination: '/blog/omega-symbol-meaning-uses-math-science', permanent: true },
    { source: '/blog/latex-table-generator-create-tables-easily', destination: '/learn/tables', permanent: true },
    { source: '/blog/latex-table-spacing-row-column-separation', destination: '/learn/tables', permanent: true },
    { source: '/blog/overleaf-alternatives-research-writing-2025', destination: '/blog/overleaf-alternatives-research-writing-2026', permanent: true },
    { source: '/blog/latex-brackets-accolades-sizing-guide', destination: '/learn/brackets', permanent: true },
    { source: '/blog/latex-brackets-parentheses-printing-guide', destination: '/learn/brackets', permanent: true },
    { source: '/blog/latex-subscripts-superscripts-complete-guide', destination: '/learn/subscripts-superscripts', permanent: true },
    { source: '/blog/latex-table-generator', destination: '/learn/tables', permanent: true },
    // Comparison posts with out-of-date prices and unsourced benchmarks, replaced
    // by the sourced answer guides (2026-11).
    { source: '/blog/octree-vs-overleaf', destination: '/learn/octree-vs-overleaf', permanent: true },
    { source: '/blog/overleaf-vs-octree-latex-editor-speed-comparison-2025', destination: '/learn/octree-vs-overleaf', permanent: true },
    { source: '/blog/top-ai-latex-tools-compared-pricing-speed-accuracy', destination: '/learn/best-ai-latex-editors', permanent: true },
    // Blog posts that duplicated a /learn guide and split its rankings; their
    // extra material was folded into the guide (2026-12).
    { source: '/blog/insert-images-latex-complete-guide', destination: '/learn/images', permanent: true },
    { source: '/blog/beamer-presentations-latex-slides-tutorial', destination: '/learn/beamer', permanent: true },
    { source: '/blog/latex-code-listings-programming-display', destination: '/learn/code-listings', permanent: true },
    // Folded into the templates guide (step-by-step section, common errors, FAQ) on 2026-12-25.
    { source: '/blog/how-to-create-resume-in-latex-complete-guide', destination: '/blog/latex-resume-templates-professional-cv-guide', permanent: true },
  ]

  // The old Compile API page documented a raw compile host and an API key that
  // never existed; the public API and MCP server are documented on /developers.
  // /docs/compile-api/ is first stripped by trailingSlashRedirect, then lands
  // here: two hops, no loop.
  const retiredPages = [
    { source: '/docs/compile-api', destination: '/developers', permanent: true },
  ]

  // Mediavine Journey hosts the ads.txt for useoctree.com and its subdomains.
  const adsTxt = {
    source: '/ads.txt',
    destination: 'https://adstxt.journeymv.com/sites/36c60625-a8d7-481a-8350-4b90d74d08d9/ads.txt',
    permanent: true,
  }

  // trailingSlashRedirect first: see src/lib/posthogRelay.js.
  const redirects = [trailingSlashRedirect, internetExplorerRedirect, adsTxt, ...retiredBlogPosts, ...retiredPages]

  return redirects
}

export default redirects
