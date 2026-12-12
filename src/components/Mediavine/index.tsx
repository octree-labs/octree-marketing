/**
 * Mediavine Journey ad tag. Loaded only on the editorial routes (/blog and
 * /learn), never on the homepage, pricing or legal pages. In-content ads are
 * placed inside the elements matched by the site's Content Selector in the
 * Mediavine dashboard (.payload-richtext.prose, article.prose, …).
 */
export function MediavineScript() {
  return (
    <script
      async
      data-noptimize="1"
      data-cfasync="false"
      src="https://scripts.scriptwrapper.com/tags/36c60625-a8d7-481a-8350-4b90d74d08d9.js"
    />
  )
}
