'use client'

import React, { Suspense, useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

import {
  BEFORE_NAVIGATION,
  EVENTS,
  setPostHogClient,
  track,
  trackPageview,
} from '@/lib/analytics'
import { POSTHOG_RELAY_PATH, resolveIngestHost, uiHostFor } from '@/lib/posthogRelay'
import { isGoogleAppStackOverflow } from '@/utilities/isGoogleAppStackOverflow'

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY
const APP_ORIGIN = 'https://app.useoctree.com'

let loadStarted = false

/**
 * posthog-js is fetched with a dynamic import once the browser is idle after
 * hydration, so its ~100 KB stays out of the critical path. Events tracked
 * before then (including the first pageview) are queued by lib/analytics and
 * replayed once it is ready. Without a key (local dev) this is a no-op.
 */
function loadPostHog() {
  if (loadStarted || !POSTHOG_KEY) return
  loadStarted = true
  import('posthog-js')
    .then(({ default: posthog }) => {
      posthog.init(POSTHOG_KEY, {
        // First-party relay on this site's own origin (src/lib/posthogRelay.js):
        // posting to *.posthog.com directly is blocked by common ad blockers.
        api_host: POSTHOG_RELAY_PATH,
        ui_host: uiHostFor(resolveIngestHost(process.env.NEXT_PUBLIC_POSTHOG_HOST)),
        person_profiles: 'identified_only',
        // App Router navigations do not reload the page; PostHogPageView captures them.
        capture_pageview: false,
        capture_pageleave: true,
        capture_exceptions: true,
        cross_subdomain_cookie: true,
        persistence: 'localStorage+cookie',
        // The contact form collects emails: never record what is typed.
        session_recording: { maskAllInputs: true },
        // The Google app on iOS injects a script that overflows its own stack on
        // some pages; it is not our code, so keep it out of error tracking.
        before_send: (event) => {
          if (
            event?.event === '$exception' &&
            isGoogleAppStackOverflow(navigator.userAgent, event.properties?.$exception_list)
          ) {
            return null
          }
          return event
        },
      })
      setPostHogClient(posthog)
    })
    .catch(() => {
      // Blocked or offline: analytics must never break the page.
    })
}

function usePostHogLoader() {
  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(loadPostHog, { timeout: 2000 })
      return () => window.cancelIdleCallback(id)
    }
    const id = setTimeout(loadPostHog, 1000)
    return () => clearTimeout(id)
  }, [])
}

/** "/learn/tables" -> "learn:tables", "/blog/foo" -> "blog:foo", "/" -> "home". */
function locationFromPathname(pathname: string): string {
  const trimmed = pathname.replace(/^\/+|\/+$/g, '')
  return trimmed ? trimmed.replace(/\//g, ':') : 'home'
}

function PostHogPageView() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (!pathname) return
    let url = window.origin + pathname
    const query = searchParams.toString()
    if (query) url += `?${query}`
    trackPageview(url)

    // Content views, derived from the route so pages need no per-file edits.
    const blog = pathname.match(/^\/blog\/(?!page\/)([^/]+)\/?$/)
    if (blog) track(EVENTS.BLOG_POST_VIEWED, { slug: blog[1] })
    const learn = pathname.match(/^\/learn\/([^/]+)\/?$/)
    if (learn) track(EVENTS.LEARN_GUIDE_VIEWED, { slug: learn[1] })
  }, [pathname, searchParams])

  return null
}

/**
 * One capture-phase listener for every link into the app, so server-rendered
 * CTAs stay server components. The location comes from the nearest
 * `data-cta-location` attribute, falling back to the current route.
 */
function PostHogCtaClicks() {
  const pathname = usePathname()

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!anchor || anchor.origin !== APP_ORIGIN) return
      const location =
        anchor.closest('[data-cta-location]')?.getAttribute('data-cta-location') ||
        locationFromPathname(pathname || '/')
      // Same-tab CTAs unload this page immediately; never preventDefault, never await.
      track(EVENTS.CTA_CLICKED, { location, href: anchor.href }, BEFORE_NAVIGATION)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [pathname])

  return null
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  usePostHogLoader()

  return (
    <>
      {children}
      <PostHogCtaClicks />
      {/* useSearchParams needs a Suspense boundary so static pages keep prerendering. */}
      <Suspense fallback={null}>
        <PostHogPageView />
      </Suspense>
    </>
  )
}
