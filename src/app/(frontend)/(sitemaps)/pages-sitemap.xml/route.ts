import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getServerSideURL } from '@/utilities/getURL'
import { latexErrors } from '@/data/latex-errors'
import { errorReferenceModified, learnModified } from '@/data/learn-modified'

const getPublishedPages = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const SITE_URL = getServerSideURL().replace(/\/$/, '')

    const results = await payload.find({
      collection: 'pages',
      overrideAccess: false,
      draft: false,
      depth: 0,
      limit: 1000,
      pagination: false,
      where: {
        _status: {
          equals: 'published',
        },
      },
      select: {
        slug: true,
        updatedAt: true,
      },
    })

    return results.docs
      .filter((page) => Boolean(page.slug))
      .map((page) => ({
        loc: page.slug === 'home' ? `${SITE_URL}/` : `${SITE_URL}/${page.slug}`,
        lastmod: page.updatedAt || undefined,
      }))
  },
  ['published-pages-sitemap'],
  {
    tags: ['pages-sitemap'],
  },
)

export async function GET() {
  const site = getServerSideURL().replace(/\/$/, '')
  const pages = await getPublishedPages()

  return getServerSideSitemap([
    ...['blog', 'developers', 'privacy', 'terms'].map((path) => ({ loc: `${site}/${path}` })),
    { loc: `${site}/learn`, lastmod: '2026-12-16' },
    ...Object.entries(learnModified).map(([slug, lastmod]) => ({
      loc: `${site}/learn/${slug}`,
      lastmod,
    })),
    ...latexErrors.map(({ slug }) => ({
      loc: `${site}/learn/errors/${slug}`,
      lastmod: errorReferenceModified,
    })),
    ...pages,
  ])
}
