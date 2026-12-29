import type { CaptureOptions, PostHog } from 'posthog-js'

/**
 * Product analytics event names for the marketing site.
 * Event properties must never contain PII — slugs, hrefs and locations only.
 */
export const EVENTS = {
  CTA_CLICKED: 'cta_clicked',
  BLOG_POST_VIEWED: 'blog_post_viewed',
  LEARN_GUIDE_VIEWED: 'learn_guide_viewed',
  /** The in-content "Open in Octree" box scrolled into view. Props: placement. */
  CTA_IMPRESSION: 'cta_impression',
  /** "Open in Octree" pressed on a blog post or learn guide. Props: source, title_length. */
  OPEN_IN_OCTREE_CLICKED: 'open_in_octree_clicked',
  /** A pricing section was at least half in the viewport, once per page load. Props: section. */
  PRICING_VIEWED: 'pricing_viewed',
  /** A plan button or link in a pricing section was pressed. Props: plan, cta, href (path only). */
  PRICING_PLAN_CLICKED: 'pricing_plan_clicked',
} as const

export type EventName = (typeof EVENTS)[keyof typeof EVENTS]
export type EventProps = Record<string, string | number | boolean | null | undefined>

/*
 * posthog-js (~100 KB compressed) is loaded lazily, after the page is
 * interactive (see components/providers/posthog.tsx), so it never competes
 * with first paint or hydration. Only types are imported here: a value import
 * would pull the library back into every page's initial bundle.
 *
 * Calls made before it has loaded are queued and replayed once it has. Without
 * a key (local dev) it never loads and every call stays a no-op.
 */
let client: PostHog | null = null
const MAX_QUEUED = 50
const queue: Array<(ph: PostHog) => void> = []

function withClient(fn: (ph: PostHog) => void) {
  if (typeof window === 'undefined') return
  if (client) {
    try {
      fn(client)
    } catch {
      // Analytics must never break the UI.
    }
  } else if (queue.length < MAX_QUEUED) {
    queue.push(fn)
  }
}

/** Called once by the PostHog provider after posthog.init(); replays queued calls. */
export function setPostHogClient(ph: PostHog) {
  client = ph
  for (const fn of queue.splice(0)) withClient(fn)
}

/** True once posthog.init() has run in the browser (false on the server or without a key). */
export function isPostHogLoaded(): boolean {
  return client !== null
}

/** Capture a product event; queued until PostHog has loaded. */
export function track(event: EventName, props?: EventProps, options?: CaptureOptions) {
  withClient((ph) => ph.capture(event, props, options))
}

/** Capture an App Router pageview (posthog's own capture_pageview is off). */
export function trackPageview(url: string) {
  withClient((ph) => ph.capture('$pageview', { $current_url: url }))
}

/** Report an error caught by an error boundary. */
export function captureException(error: unknown) {
  withClient((ph) => ph.captureException(error))
}

/**
 * For events fired right before a full-page navigation (CTA into the app):
 * skip the batch queue and use sendBeacon so the request outlives the page.
 */
export const BEFORE_NAVIGATION: CaptureOptions = { send_instantly: true, transport: 'sendBeacon' }
