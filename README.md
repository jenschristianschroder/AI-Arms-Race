# Number Must Go Up · AI Arms Race

A mobile incremental game in which a cheerful CRT robot eats the internet, the board measures progress in benchmark points, and the plant has career ambitions.

## Play

Tap **Train model**. Your first GPU costs 10 BP and earns one point per second. Data Scrapers improve each tap. Hype Machines multiply both forms of production. Each path gets more expensive independently. Every 25th training run triggers Demo Day, earning a bonus worth five taps plus ten seconds of passive production. On phones, a compact training button follows you into the shop.

At 100 lifetime BP, the board gives you a seat. Choose a directive to double active or passive earnings and halve the other. Balanced restores the standard rates. Switching is free. Spending points leaves your lifetime milestone progress intact. Reach one million lifetime BP to win, then keep playing if the board insists.

Open **Lab Cam 01** to inspect your lab. Each first upgrade adds a prop to the scene. The trophy opens field records for five milestones and three discoverable secrets. Saves live in the current browser and include up to eight hours of passive earnings between visits. Sound is opt-in.

## Run locally

From the repository root, run `python3 -m http.server 3000` and open <http://localhost:3000>. The game uses native ES modules and needs only a static HTTP server.

## GitHub Pages

In the repository’s **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. GitHub displays the published URL when deployment finishes. Every game asset uses a relative URL, so the same files work at a project subpath or a custom domain.

## Create another theme

1. Copy `themes/ai/` into a new directory. Give the copy a unique `id` to keep its save independent.
2. Edit the new theme’s text, upgrade identities, illustrations, colors, milestone names, directives, news headlines and secrets. Replace its asset URLs with paths relative to the project root.
3. Change the one-line export in `theme.js` to select the new variant.

The dashboard uses a landscape hero image and a transparent sprite per upgrade. The theme palette supplies CSS custom properties, and each path supplies its own accent and surface colors. The interactive lab scene uses a 336 × 142 pixel illustration. Optional transparent upgrade props use the same dimensions. Each secret defines a clickable rectangle as percentages of the scene in left, top, width, height order. A rectangular hotspot is keyboard accessible and its action label is read aloud. Keep the baked-in speech bubble in the scene artwork when translating or repainting.

`economy.js` owns the progression rules, prices, income, modifiers, clock and save structure. The three stable path IDs connect those mechanics to theme presentation. Additional skins can change the entire story without modifying this module. The renderer and input handling live in `app.js`, with responsive layout in `style.css`.

## Verify the economy

Run `node --test tests/economy.test.mjs` with Node 20 or later.
