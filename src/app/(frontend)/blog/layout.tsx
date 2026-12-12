import React from 'react'

import { MediavineScript } from '@/components/Mediavine'

/** Loads the Mediavine ad tag on the blog index and every post. */
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MediavineScript />
      {children}
    </>
  )
}
