# drabid.com.np

Personal site of Drabid Subedi, served by GitHub Pages at https://drabid.com.np.

## In plain words

**What it is:** My personal website, https://drabid.com.np.

**What's inside:** A home page that tells my story, four focused pages (AI training, government and banks, speaking, cybersecurity) and a printable speaker one-sheet. Nearly all the words are in one file (`src/data/site.ts`); the rest is the design and the setup that publishes it automatically when I make a change.

**Why it exists:** So anyone who meets me, hires me or invites me to speak can see who I am and what I do in one clear place.

**What I'm aiming for:** A clean personal brand, not a CV list, that presents my experience across AI adoption, AI education and research, cybersecurity and governance, and training. Every fact on it is one I have confirmed.

It is a static site built with [Astro](https://astro.build). No database, no tracking, no JavaScript framework in the browser.

## Change what the site says

The home page's words live in one file: [`src/data/site.ts`](src/data/site.ts). Each focused page keeps its own words at the top of its file in `src/pages/`. Edit, commit and push to `main`. The site rebuilds and goes live in a minute or two.

Rule for all of them: every number, date, employer and outcome must be one Drabid has confirmed. Nothing about school years, childhood or family. For the CARI research, say what the group studies, never how.

**Key words in colour.** Wrap a phrase as `{blue|like this}` (or `red`, `green`, `yellow`) and it is set in that colour with a soft marker under it. Keep it to one or two phrases a paragraph: the words a reader should catch at a glance.

**The story.** `story` in `site.ts` is the spine of the home page: an opening and one chapter per room, oldest first. Each chapter lists the roles (from `experience.roles`) whose details sit under it.

**When a number changes** (people trained, cohorts, places), search `site.ts` and `src/pages/` for the old figure: the same fact appears in the hero, the story, the bios and the focused pages, and they must agree.

## Add photos

Photos are work photos only. The off-the-clock strip near the foot of the page uses small line drawings, not photographs.

Every photo slot is marked `PHOTO SLOT` in `src/data/site.ts`:

| Slot | Field | Where it shows |
|---|---|---|
| Hero photos | `hero.slides` | The stage beside the headline. Five at most, the best one first |
| Portrait | `story.portrait` | Beside the opening of the story |
| Chapter photos | `photo` on a chapter in `story.chapters` | Beside that chapter |
| Role photos | `photo` on a role in `experience.roles` | Inside that role when it is opened |
| Graduation | `credentials.photo` | With the credentials list |
| Session photos | `teaching.photos` | The first four fill the mosaic; every one opens in the full-screen viewer |
| Featured talk | `featuredTalk.poster` | The last tile of the mosaic |
| Headshot | `kit.headshot` | The download in the speaker kit (`public/downloads/`) |

To add one, make the optimised pair from the original with the script below, then paste the line it prints into `site.ts` and write the alt text. Originals stay wherever they are on your computer; only the optimised files go into the repo.

```
node scripts/photos.mjs manifest.json
```

`manifest.json` is a list you write for the occasion, for example:

```json
[{ "name": "talk-room", "src": "/Users/me/Downloads/IMG_0042.JPG", "aspect": 1.5, "focus": [0.6, 0.4] }]
```

`aspect` and `focus` are optional: they crop the photo and say which point to keep in view. The header of `scripts/photos.mjs` lists every option.

## Run it locally

```
npm install
npm run dev      # live preview at http://localhost:4321
npm run build    # writes the site to dist/
npm run check    # checks every built page (headings, links, photos, meta tags, sitemap, required files)
```

Needs Node 22 or newer.

## How it is put together

```
src/data/site.ts        the words of the home page, and the facts every page draws on
src/lib/rich.ts         turns {blue|key words} into coloured text
src/styles/global.css   colours, type scale, spacing and motion, as tokens
src/components/         one file per section of the home page, in the order of src/pages/index.astro
src/components/Landing.astro   the template the four focused pages share
src/layouts/Base.astro  <head>, structured data, the photo viewer, the video player and the page script
src/pages/index.astro   the home page: the order of the sections
src/pages/*.astro       the focused pages and the one-sheet (add a new one to scripts/check.mjs and public/sitemap.xml)
public/                 files copied as they are (CNAME, icons, sharing image, fonts, photos, downloads, sitemap)
scripts/photos.mjs      makes the optimised photo files
scripts/check.mjs       checks run after every build
```

The home page, top to bottom: hero, my story (five chapters, with roles and credentials inside them), expertise (how I teach, three fields, four other sides of the work), four lines said in the room, speaking (places, photos, recordings, sessions), what people say, work with me (who I work with, sessions, speaker kit, questions, the public record), off the clock, contact.

### Colour

Warm ivory paper, an indigo-black ink, and four colours with white as the fifth. Each colour stands for one kind of work, everywhere on the site. The token names are the colour families; the shades are in the right-hand column.

| Token | Shade | Stands for |
|---|---|---|
| `blue` | Iris | AI education |
| `yellow` | Marigold | Research and study |
| `green` | Jade | Security and GRC |
| `red` | Ruby | The stage: speaking, hosting, events |

The one gradient on the page (`--dusk`: iris to violet to ruby to amber) is kept for the last words of the headline.

Give any element `data-hue="blue"` (or `red`, `green`, `yellow`) and everything inside reads the local tokens `--hue` (marks and fills), `--hue-t` (text, passes 4.5:1 on the page), `--hue-bg` (wash) and `--hue-edge` (border). A section with `data-ambient` tints the whole page faintly in its colour while it is being read. Light and dark values are both in `global.css`; the switch in the nav stores the visitor's choice in their browser, and light is the default.

### Type

Instrument Serif for headlines and figures, Instrument Sans for reading, the system monospace for small labels. Both families are served from `public/fonts/` under the SIL Open Font License (licence files alongside).

### Motion

Everything is visible without JavaScript and for visitors who ask for reduced motion. Otherwise sections rise into place as they are scrolled to, photos uncover, figures count up, and the hero photos advance on their own. Anything that moves by itself has a pause button and stops when it is pointed at.

## Deployment

`.github/workflows/deploy.yml` builds, checks and publishes on every push to `main`. In the repository's **Settings → Pages**, the source must be set to **GitHub Actions**. The custom domain is kept in `public/CNAME`.

Pull requests are built and checked but not published.
