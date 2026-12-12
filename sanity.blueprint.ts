import {defineBlueprint, defineSyncTagInvalidateFunction} from '@sanity/blueprints'

const PRODUCTION_PROJECT_ID = 'ki9gty8o'
const PRODUCTION_DATASET = 'production'
const PRODUCTION_REVALIDATE_URL = 'https://www.publicenvirodata.org/api/revalidate-tags'

/**
 * Deploy with `npx sanity blueprints deploy` from the repo root.
 * Set SANITY_REVALIDATE_SECRET in the shell for that command. The same value
 * belongs on Vercel Production only.
 */
const secret = process.env.SANITY_REVALIDATE_SECRET

export default defineBlueprint({
  resources: [
    defineSyncTagInvalidateFunction({
      name: 'invalidate-production-tags',
      event: {
        resource: {
          type: 'dataset',
          id: `${PRODUCTION_PROJECT_ID}.${PRODUCTION_DATASET}`,
        },
      },
      env: {
        REVALIDATE_URL: PRODUCTION_REVALIDATE_URL,
        ...(secret ? {SANITY_REVALIDATE_SECRET: secret} : {}),
      },
    }),
  ],
})
