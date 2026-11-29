import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
    dataset: process.env.SANITY_STUDIO_DATASET!,
  },
  deployment: {
    /**
     * Set by the deploy scripts. Empty selects no existing Studio, so
     * `sanity deploy --url` can target a hostname. A set id updates that Studio.
     */
    ...(process.env.SANITY_STUDIO_APP_ID ? {appId: process.env.SANITY_STUDIO_APP_ID} : {}),
    autoUpdates: true, // https://www.sanity.io/docs/studio/latest-version-of-sanity
  },
})
