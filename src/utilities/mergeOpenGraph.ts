import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'
import { OCTREE_SHORT_SUMMARY } from '@/data/octree-facts'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description: OCTREE_SHORT_SUMMARY,
  images: [
    {
      url: `${getServerSideURL()}/images/homepage-og.png`,
      width: 1200,
      height: 630,
      alt: 'Octree - AI LaTeX Editor',
    },
  ],
  siteName: 'Octree',
  title: 'Octree',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}
