# AstraForge

A cinematic story of space exploration. The original Earthrise layers, typefaces, palette, narrative reel, and card treatments remain, with exploration replacing the lunar travel concept.

- **Earthrise & field notes:** layered lunar imagery and clickable observation stories with full reading panels.
- **Solar System:** eight selectable planet models, animated orbits, pause control, and scientific details. The diagram is illustrative, not to scale.
- **Universe & Milky Way:** organized NASA image cards for stars, our galaxy, and the wider universe, with detailed reading panels.
- **Explorer access:** opened only from the top Sign in / Guest button, with avatar selection and Neon Auth email/password sign-up, sign-in, sign-out, session restoration, password reset, and persistent guest mode. Exploration is public; guests do not create an authenticated account.
- **Astra guide:** the corner assistant cycles through curated space facts on tap. It does not call a generative AI service.

## Development

```sh
pnpm install
cp .env.example .env.local
# Fill in the Auth URL and a generated cookie secret.
pnpm dev
```

The Next.js app requires Node.js 20.9 or newer. On managed environments whose outbound networking requires HTTP proxy variables, start the server with `NODE_USE_ENV_PROXY=1` on a Node.js version supporting it.

## Neon Auth

Auth uses `@neon/auth` Managed Better Auth through same-origin `/api/auth/*` handlers. No database password is needed in the app.

Development resources:

- Project: `solitary-dust-10865314`
- Isolated branch: `astraforge-exploration` (`br-royal-heart-bko0dwbd`)
- Auth URL: `https://ep-fancy-leaf-bko1swtt.neonauth.c-2.ap-southeast-2.aws.neon.tech/neondb/auth`

Set these server environment variables locally and on your deployment host:

| Variable | Value |
| --- | --- |
| `NEON_AUTH_BASE_URL` | The intended Neon branch's Auth URL, including `/neondb/auth` |
| `NEON_AUTH_COOKIE_SECRET` | A secret of at least 32 characters; generate using `openssl rand -base64 32` |

Register the deployment's exact HTTPS origin in that branch's Neon Auth trusted domains before enabling sign-in there. Localhost and this task's Cloud preview are configured. Keep `.env.local` and cookie secrets out of Git. Use a separate production branch and custom SMTP for production email delivery; this development branch uses Neon's shared sender. Password-reset delivery has not been verified with a real inbox.

All exploration sections are public by design. `/api/explorer` demonstrates an authenticated server-side session check and returns 401 without a user session. Never use the guest-mode local-storage flag to authorize private data.

## Validation

```sh
pnpm exec tsc --noEmit
pnpm build
```

Verified in headless Chromium: planet selection, fact cycling, guest persistence after reload, mobile navigation and overflow, Neon sign-up, session restoration, sign-out, incorrect-password feedback, sign-in, and the reset-password page. The authenticated API returned 200 with a session and 401 without one. Recheck these flows after configuring a production origin. Reset email delivery and token redemption remain unverified.

The generated imagery is illustrative. Scientific copy and planet data live in `lib/content.ts`.
