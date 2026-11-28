# Studio and website environments

The website and Sanity Studio each have a development path and a production path. They stay paired: a pull request reads the `development` dataset, and `main` reads the `production` dataset.

Deploying Studio updates the editor for one dataset. It does not copy documents into the other dataset.

## Where each environment points

| Place | Website dataset | Studio |
| --- | --- | --- |
| Local `pnpm dev` | `NEXT_PUBLIC_SANITY_DATASET` in `apps/web/.env.local` | `SANITY_STUDIO_DATASET` in `apps/studio/.env`, at [http://localhost:3333](http://localhost:3333) |
| Vercel Preview (pull requests and other branches) | `development` | [https://pedp-website-development.sanity.studio/](https://pedp-website-development.sanity.studio/) |
| Vercel Production (`main`) | `production` | [https://pedp-website.sanity.studio/](https://pedp-website.sanity.studio/) |

Local `pnpm dev` reads the `.env` files. It does not use the Vercel Development environment unless you run `vercel env pull`. For feature work, set both local dataset variables to `development` so you are not editing production.

Vercel keeps two values of `NEXT_PUBLIC_SANITY_DATASET`: `production` for Production, and `development` for Preview and Development. `NEXT_PUBLIC_` values are fixed when a deployment is built. Redeploy a pull request after changing them.

## Hosted Studios

Both Studios were deployed from this repo. The dataset is chosen with `SANITY_STUDIO_DATASET` at deploy time. The Studio screen does not show that name. In the browser network tab, a request to `api.sanity.io` includes `/development` or `/production` in the path.

| URL | Dataset | App id |
| --- | --- | --- |
| [https://pedp-website.sanity.studio/](https://pedp-website.sanity.studio/) | `production` | `bieu7h0rd07uqm4yiaznzetj` |
| [https://pedp-website-development.sanity.studio/](https://pedp-website-development.sanity.studio/) | `development` | `ucfkxmp016k4tzrz3fz2u6yo` |

`apps/studio/sanity.cli.ts` reads `SANITY_STUDIO_APP_ID`. The deploy scripts set that id and the dataset. `pnpm run deploy` is the production deploy.

## Feature branch with Studio changes

A pull request that changes `apps/studio/**` deploys the development Studio. The workflow is `.github/workflows/studio-deploy.yml`. It needs a `SANITY_AUTH_TOKEN` secret that can deploy this project, and the `SANITY_STUDIO_PROJECT_ID` repository variable.

To deploy that Studio from a machine, from `apps/studio`:

```bash
pnpm run deploy:development
```

Add trial content at the development Studio. The pull-request site reads the `development` dataset. The live site keeps reading `production`.

## After merge to `main`

Vercel deploys the production website from `main`. That site reads `production`.

A push to `main` that changes `apps/studio/**` deploys the production Studio with the same workflow. From a machine:

```bash
pnpm run deploy:production
```

Documents created in the development dataset stay there. Publish the real content in the production Studio after this deploy. Importing the development dataset over production would replace live content with the copy.
