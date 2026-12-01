# Remix of Remix of Remix of Remix of Remix of Build It Better

BUILD IT

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://moviemaxlivetv.nexusplatformafrica.workers.dev (Cloudflare; Lovable address https://signal-showtime-studio.lovable.app)

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b34e7541-6e03-40e2-977f-e5a7a14db45b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deploy the website to Vercel

1. Import this GitHub repository into Vercel with the repository root as the Root Directory.
2. Leave the build and install commands at their repository defaults. The included
   `vercel.json` supplies them; leave the Output Directory override disabled.
3. Deploy. The build selects Nitro's Vercel adapter automatically and generates
   `.vercel/output`, including server functions, API routes, pages and static assets.

Node.js 22 is selected in `package.json`. Existing station data, media storage and
Firebase configuration remain unchanged; no new environment variables are needed.
For Google or redirect-based Firebase sign-in, add your actual Vercel/custom domain
to Firebase Console → Authentication → Settings → Authorized domains.

Vercel hosts the website, `/output`, and the engine API, **not** the persistent
camera/FFmpeg broadcaster. Keep that service on Railway. Its current broadcast
page remains `https://moviemaxtv.luofilm.site/output`; if moving that page too, update
the broadcaster's output address to your deployed Vercel/custom domain.

Deployments in Lovable continue using the existing Worker adapter.
