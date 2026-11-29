import {SanityLive} from '@/sanity/live'

/**
 * Development skips the subscriber. Preview deployments listen in the open browser.
 * The production deployment waits until the production sync-tag function has dropped
 * the saved pages, so a publish is visible even when no browser was open.
 */
export function SanityLiveRoot() {
  if (process.env.NODE_ENV === 'development') {
    return null
  }

  const waitForProductionFunction = process.env.VERCEL_ENV === 'production'

  return <SanityLive waitFor={waitForProductionFunction ? 'function' : undefined} />
}
