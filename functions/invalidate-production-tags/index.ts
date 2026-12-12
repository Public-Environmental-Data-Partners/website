import {syncTagInvalidateEventHandler} from '@sanity/functions'

/**
 * Runs on Sanity when a document in the production dataset is published.
 * Drops the live site's saved pages, then releases the event to open browsers.
 * Preview publishes do not reach this function.
 */
export const handler = syncTagInvalidateEventHandler(async ({event, done}) => {
  const {syncTags} = event.data

  try {
    await revalidateProduction(syncTags)
  } catch (error) {
    console.error('Failed to drop the production page cache, releasing the live event anyway', error)
  }

  const response = await done(syncTags)
  if (!response.ok) {
    console.error('Sanity invalidation done endpoint responded with HTTP', response.status)
  }
})

async function revalidateProduction(syncTags: string[]) {
  const url = process.env.REVALIDATE_URL
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!url || !secret) {
    throw new Error('REVALIDATE_URL and SANITY_REVALIDATE_SECRET must be set on the function')
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${secret}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({syncTags}),
  })
  if (!response.ok) {
    throw new Error(`${url} responded with HTTP ${response.status}: ${await response.text()}`)
  }
  console.log(`Dropped ${syncTags.length} production sync tags`)
}
