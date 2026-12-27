# Design: Eden1 Coaching Hub

An app a team opens during prep, between scrims and on a phone. Clarity and speed come first.

## References (given by the client)
- **strats.gg/valorant/lineups**, the UX model. A left panel holds the map, "Change map" opens in place, filters sit under it, the result fills the rest.
- **tricks.gg**, the look. Neutral graphite, white main button, large calm titles, map photography as the only decoration.
- **valoplant.gg**, the editor. Tools on one side, agents on the other, the map as large as the window allows.

## Palette (Tailwind tokens in `tailwind.config.ts`)
| Token | Hex | Role | On ground |
|---|---|---|---|
| ground / panel / raised / lifted | #15171A #1C1F23 #262A30 #313640 | page, surface, control, hover | |
| ink / soft / muted | #F2F3F5 #C6CBD2 #9BA3AE | titles, reading text, secondary text | 16:1, 11:1, 7:1 |
| brand | #FF4655 | logo, active navigation | 5.6:1 |
| atk / def | #FF9270 #55CDB8 | attack, defense | > 8:1 |
| win / loss / warn | #6BD08A #FF7480 #F1BC58 | results, errors, points to fix | > 6:1 |

A side or a result is always written as a word too. Colour alone never carries meaning.

## Type
- **Archivo**, slightly condensed: titles, map names, scores, round numbers.
- **Archivo, very condensed, extra bold, capitals** (`.poster`): the home page, the top bar and team names. Large sizes only, never for reading text.
- **Hanken Grotesk**: everything that is read. 16px body, 14px minimum for useful text, sentence case.

## Home page and top bar
- First screen (`MapHero`): the name of the hub in poster type, five agents standing on the chosen map, and the 13 maps under them. Choosing a map changes the scene and the links. When the team has a compo on that map, its own agents stand there. On phones the picture sits above the text, never under it.
- Then `TeamDesk` (last match, newest strat, best time to play, or the team code), `AboutEden` (built like the first screen: one agent on a map, results under it, then the method), `LearnBand`.
- The slanted cut comes from the V of the logo (`.slant`): logo, active section, map strip. Nowhere else.
- In the top bar, Strategies, Compos, Match notes and Fundamentals open a panel on hover or with its arrow: maps or topics (`NavPanel`). Its link always works in one click. The bar height is the `--nav` variable; use it for anything sticky.
- On phones the bar holds the logo, the team and the menu button only. Search and coach mode are buttons in the menu.

## Shape and motion
- Radius 16 for panels, 10 for controls, 7 for chips. Borders separate, no card shadows.
- Motion is feedback only (100 to 180 ms), except the agents and the landscape when the map changes on the home page (300 to 500 ms). It is off with `prefers-reduced-motion`.

## Do not bring back
Monospace labels, `// comment` kickers, letter-spaced capitals, coloured bars on card edges, emoji icons, neon yellow, outline text.

## Behaviour worth knowing
- Teams are listed in `lib/data/teams.ts`, and each needs a `CODE_<SLUG>` variable on the host. The code entered decides the team, and `TeamSwitch` in the top bar goes from one to another. Strategies, compos, match notes and planning belong to one team; anti-strats are shared.
- `TeamGate` asks for the team code in place, so a shared link opens the right page after unlocking. It remembers the team for 7 days, like the server cookie.
- The admin code is asked once per tab ("Coach mode"), not at each action. Deletions always ask for confirmation.
- The server checks it too: the right code opens a signed 12 hour cookie (`lib/admin-session.ts`), and without it every write answers 403. Players save their own availability without it.
- No native `alert`, `confirm` or `prompt`: use `Dialog` or `Confirm`. Only closing the tab shows the browser's own message, which cannot be replaced.
- Strat editor: clicking a drawing selects it, and `SelectionBar` holds everything that can be changed on it. A strat can have several steps (`step` on each shape, absent for the first one). The drawing in progress is kept in `localStorage`.
- Fundamentals shows one topic at a time. Content is keyed by topic id in `app/fundamentals/page.tsx`, the order and the one-line idea live in `lib/data/fundamentals-nav.ts`.
- Anti-strats and debriefs show their text on the minimap (`SituationMap`): a `scene` next to the text, with places named in `lib/data/spots.ts`. Green is where to hit, red is them or a danger, white is us. The picture never says more than the text.
- Strat coordinates are stored in a 680 × 680 space. The canvas scales, the data does not change.
- Canvas images go through `/_next/image` so the PNG export is never blocked by the browser.
