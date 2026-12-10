# Seeyaa website

English product website for the Seeyaa iPhone app. It uses Next.js with static export, following the structure of the Nemeo website.

## Development

Requires Node.js 20.9 or later.

```sh
npm ci
npm run dev
npm run lint
npm run build
```

Open [the local site](http://localhost:3000). The production build writes static files to `out/`.

The Sites deployment uses the project identity in `.openai/hosting.json`. The GitHub Pages workflow also builds the same source with the `/Seeyaa_website` base path. To deploy through that workflow, set the repository’s Pages source to GitHub Actions on a plan that supports its visibility. Run the workflow manually or set the repository variable `ENABLE_GITHUB_PAGES` to `true` for deploys on push.

The onboarding clip, poster, and icon come from the Seeyaa iOS app. The homepage uses a cropped loop of the clip, an editorial image generated with ImageGen, and a CSS adaptation of Magic UI’s Blur Fade. See [the MIT notice](THIRD_PARTY_NOTICES.md).
