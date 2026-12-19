import { describe, expect, it } from 'vitest'

import { errorReferenceModified, learnModified } from '@/data/learn-modified'
import { learnTopics } from '@/data/learn-topics'
import { answerPages } from '@/data/octree-facts'

describe('Learn sitemap dates', () => {
  it('covers every guide and editor comparison exactly once', () => {
    const slugs = [...learnTopics, ...answerPages].map(({ slug }) => slug)
    expect(Object.keys(learnModified).sort()).toEqual(slugs.sort())
  })

  it('uses valid calendar dates for guides and error references', () => {
    for (const date of [...Object.values(learnModified), errorReferenceModified]) {
      expect(new Date(date).toISOString().slice(0, 10)).toBe(date)
    }
  })
})
