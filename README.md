# Samia's Party

**Merry Christmas for all of you from Queena - Gracie - Valia - Joe**

[Start a party on the main TV](https://samiasparty.com/host) and share the four-letter room code. [Join on another TV](https://samiasparty.com/screen) or [play on a phone](https://samiasparty.com/join). One room supports 10 TVs and 50 phone players. The main TV approves up to nine extra screens and chooses one phone admin. Multiple TVs can request access together. Samia’s Party includes 24 games, with eight picture and sound games for kids who don’t read yet.

## Run Locally

Needs Node 22 or newer:

```sh
npm ci
npm run dev
```

Open `http://localhost:4477` — click **Start Big Screen** to create a room, then open `/join/<CODE>` in another tab or on your phone.

## Publish Online (Vercel + WebSocket Game Server)

Because live games use persistent WebSockets (`ws`) and real-time in-memory game loops, deploy in two clean pieces:

### 1. Deploy the WebSocket Game Server (Railway, Fly.io, or Render)

**Railway (easiest):**
1. Push this repository to GitHub.
2. Create a new project in [Railway](https://railway.com) → **Deploy from GitHub repo** → select `samias-party`.
3. Railway automatically detects `npm start` and `/health` from `railway.json`.
4. Generate a public domain in Railway Settings → Networking (for example `https://samias-party-server.up.railway.app`).
5. Add environment variables in Railway:
   - `PUBLIC_APP_URL` = your Vercel site URL (e.g., `https://samias-party.vercel.app` or `https://samiasparty.com`)
   - `ALLOWED_ORIGIN` = your Vercel site URL (comma-separated if you use both `*.vercel.app` and a custom domain)

*(You can also deploy the included `Dockerfile` to **Fly.io** or **Render** with the exact same environment variables.)*

### 2. Deploy the Website to Your New Vercel Account

1. Sign up / log in at [vercel.com](https://vercel.com) and import the `samias-party` GitHub repo (or run `npx vercel` from this folder).
2. In Vercel Project Settings → **Environment Variables**, add:
   - `PARTY_SERVER_URL` = your WebSocket server URL from Step 1 (e.g., `https://samias-party-server.up.railway.app`)
3. Deploy! `vercel.json` automatically runs `npm run build:vercel`, bundles the frontend assets, and configures clean `/host/:code` and `/join/:code` routes.
4. *(Optional)* Add a custom domain (e.g., `samiasparty.com`) in Vercel → Settings → Domains, then update `PUBLIC_APP_URL` and `ALLOWED_ORIGIN` on the WebSocket server to match.

## Environment Variables (Server)

| Variable | Description | Default |
|---|---|---|
| `PORT` | HTTP/WebSocket port | `4477` |
| `PUBLIC_APP_URL` | Public frontend URL used inside TV QR codes | Request `Origin` or `http://localhost:4477` |
| `ALLOWED_ORIGIN` | Allowed CORS origins (comma-separated) | `*` |
| `MAX_ROOMS` | Maximum simultaneous active family rooms | `200` |
| `EMPTY_ROOM_TTL_MS` | Time before an empty room is cleaned up | `1800000` (30 min) |
| `MAX_ROOM_IDLE_MS` | Maximum total inactivity before cleanup | `21600000` (6 hours) |

## Tests

```sh
npm test
```
