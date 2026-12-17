# NexusUnlocked PC — Gaming Store

This package preserves the existing 65-game catalogue, artwork, descriptions, and per-game destination URLs while refreshing the browsing flow.

## Run locally
1. Install Node.js 18 or newer.
2. Open a terminal in this project folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env` and configure your own provider values.
5. Run `npm start`, then visit `http://localhost:3000`.

## Included
- Responsive gaming catalogue with search and genre filters.
- Five featured games rotating automatically every six seconds; pause while hovered.
- Individual game details view with banner, gallery, features, size, and system requirements.
- Download calls-to-action at the top and bottom of each game details page.
- Per-game hash URL (`#game-ID`) for sharing/direct linking.
- OGAds offerwall launch button using `OGADS_DIRECT_URL`.

## Important: offerwall completion
The site intentionally does not pretend that opening an offer link or clicking a button proves that a person completed two offers. The page describes this as a sponsored offerwall, not a human-verification CAPTCHA. To unlock downloads automatically after two completed offers, configure the official OGAds postback/callback according to your OGAds account documentation and validate the signed callback server-side before issuing an unlock token. Do not rely on browser-side buttons or query parameters as proof of completion.

The existing game destination URLs are preserved as supplied in the original project. Confirm you have distribution rights and that each destination is safe and authorized before publishing.
