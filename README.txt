GAMESET STORE — STARTER WEBSITE
Files:
- index.html : responsive dark storefront, game details and verification UI
- games.json : 65 supplied game titles and genre tags; official Steam search links
- games.js : search, cards, details, OGAds outbound link and safe status-check UI

Run locally:
Open index.html in a browser, or serve this folder with any static web server.

Important:
- The provided FileCR URLs are not embedded as game-download destinations. The site uses official store search links instead.
- OGAds tracking link is wired to the Verify as Human button.
- This frontend cannot truthfully verify two completed offers by detecting a user returning to the page. A real unlock requires OGAds-supported completion/postback or API integration plus server-side validation. Do not claim offers are verified until that is implemented.
- The design uses text-based cover placeholders. Replace with licensed/official cover art assets if desired.
