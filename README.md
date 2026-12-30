<div align="center">

<img src="./assets/vantachile-avatar.png" width="176" height="176" alt="vantachile" />

# VANTACHILE

### Independent digital atelier

A fashion atelier storefront built around editorial typography, slow scroll movement, and a warm ivory visual identity.

<br />

[![GitHub](https://img.shields.io/badge/GitHub-vantachile-0B1224?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vantachile)
[![Telegram](https://img.shields.io/badge/Telegram-@vantachile-0B1224?style=for-the-badge&logo=telegram&logoColor=2F8CFF)](https://t.me/vantachile)
[![Deployment](https://img.shields.io/badge/Deployment-GitHub%20Pages-0B1224?style=for-the-badge&logo=githubpages&logoColor=2F8CFF)](https://pages.github.com/)

<br />

**A storefront with the pace of a lookbook, not the layout of a template.**

</div>

---

## Preview

<div align="center">

<img src="./assets/preview/01-intro.webp" width="100%" alt="Intro: The hero image settles and the title rises into place" />

<sub><b>Intro</b> · The hero image settles and the title rises into place</sub>

<br />
<br />

<img src="./assets/preview/02-home.webp" width="100%" alt="Home story: The manifesto appears and the featured pieces drift on scroll" />

<sub><b>Home story</b> · The manifesto appears and the featured pieces drift on scroll</sub>

<br />
<br />

<img src="./assets/preview/03-lookbook.webp" width="100%" alt="Lookbook: Vertical scrolling moves the campaigns sideways" />

<sub><b>Lookbook</b> · Vertical scrolling moves the campaigns sideways</sub>

<br />
<br />

<img src="./assets/preview/04-product.webp" width="100%" alt="Product: Size selection and the cart drawer" />

<sub><b>Product</b> · Size selection and the cart drawer</sub>

<br />
<br />

<img src="./assets/preview/05-menu.webp" width="100%" alt="Navigation: The full screen menu on narrow screens" />

<sub><b>Navigation</b> · The full screen menu on narrow screens</sub>

[**Open the live atelier →**](https://vantachile.github.io/atelier/)

</div>

---

## Contents

| No. | Section | Description |
|:--:|:--|:--|
| 01 | [Project overview](#01--project-overview) | What the atelier is and what it is intended to do |
| 02 | [The idea](#02--the-idea) | The thinking behind the experience |
| 03 | [Creative direction](#03--creative-direction) | The references that shape the identity |
| 04 | [Interface architecture](#04--interface-architecture) | The three connected layers |
| 05 | [Foundation layer](#05--foundation-layer) | Paper tones, type, and space |
| 06 | [Main website](#06--main-website) | Pages, catalogue, and ordering |
| 07 | [Motion layer](#07--motion-layer) | Scroll, reveals, and transitions |
| 08 | [Lookbook effect](#08--lookbook-effect) | Sideways movement from vertical scroll |
| 09 | [Visual system](#09--visual-system) | Colour, typography, and surfaces |
| 10 | [Interaction principles](#10--interaction-principles) | How the interface should respond |
| 11 | [Information architecture](#11--information-architecture) | Routes and how they connect |
| 12 | [Responsive experience](#12--responsive-experience) | Behaviour across screen sizes |
| 13 | [Accessibility and comfort](#13--accessibility-and-comfort) | Readability, motion, and practical use |
| 14 | [Design decisions](#14--design-decisions) | Why the project takes this direction |
| 15 | [Development approach](#15--development-approach) | Stack and tooling |
| 16 | [Working with the project](#16--working-with-the-project) | Running and adapting the code |
| 17 | [Quality review](#17--quality-review) | A practical review checklist |
| 18 | [Privacy and responsibility](#18--privacy-and-responsibility) | Publishing safely |
| 19 | [Publishing](#19--publishing) | GitHub Pages workflow |
| 20 | [Troubleshooting](#20--troubleshooting) | Where to look when something fails |
| 21 | [Credits](#21--credits) | Authorship and attribution |
| 22 | [Contact](#22--contact) | Project links |

---

## 01 / Project overview

### A storefront that reads like an editorial

vantachile atelier is a fashion storefront for a label set in Thessaloniki. It brings together a home story, three collections, a lookbook of six campaigns, product pages, a cart, and ordering through Telegram.

The project treats clothing as something to look at slowly. Large photography, a serif display face, generous margins, and scroll movement give each piece room. The catalogue is practical, but it is presented as a sequence of scenes rather than a wall of identical cards.

The brand voice describes fashion as architecture of the body. That idea shapes the layout: clear structure, thin dividing lines, restrained colour, and very few decorative elements.

The goal is not to hide the shop behind effects. A visitor still needs to find a piece, choose a size, and place an order without guessing how the page works.

### Project details

| Property | Details |
|:--|:--|
| Project name | vantachile atelier |
| Format | Fashion atelier storefront |
| Setting | Thessaloniki, Greece |
| Language | English |
| Currency | US dollars |
| Framework | Astro 7 with React 19 islands |
| Styling | Tailwind CSS 3 and CSS custom properties |
| Motion | GSAP ScrollTrigger and Lenis |
| Hosting | GitHub Pages |
| Repository | [github.com/vantachile/atelier](https://github.com/vantachile/atelier) |
| Live site | [vantachile.github.io/atelier](https://vantachile.github.io/atelier/) |
| Contact | [t.me/vantachile](https://t.me/vantachile) |

### What defines the project

**Editorial identity**

Cormorant Garamond carries the headlines. Jost handles labels, prices, and body text. Wide letter spacing and uppercase captions give the pages the rhythm of a printed catalogue.

**Warm, quiet surfaces**

Ivory, linen, smoke, and near black form the base. Gold appears sparingly, mostly in selection and focus details.

**Movement with a purpose**

The hero settles, text rises into view, featured pieces drift at different speeds, and the lookbook turns vertical scrolling into horizontal travel.

**A short path to an order**

A visitor picks a size, adds the piece to the cart, fills in a name and note, and sends a prepared message in Telegram.

**Open creative foundation**

The repository can be studied as an example of an Astro storefront with animated editorial sections.

### Conventional shop and vantachile atelier

| Conventional approach | Atelier direction |
|:--|:--|
| Product grid first | Story and atmosphere first |
| Uniform cards | Staggered compositions |
| Static banners | Scroll driven scenes |
| Bright promotional colour | Warm neutral palette |
| Long checkout funnel | Prepared Telegram message |
| Collections as filters | Collections as separate narratives |

### What the project is not

The published GitHub Pages site does not take card payments and does not confirm orders on its own. It prepares a message, and the visitor chooses whether to send it in Telegram.

Availability, prices, delivery terms, and materials shown on the site are content of the storefront. Check them before presenting them to real customers.

---

## 02 / The idea

### Why this project exists

Many online clothing shops share one structure: a promotional banner, a row of categories, and a long grid of products. It is efficient, and it often makes very different labels look alike.

This project started with a different question: what would a small atelier look like if its website behaved like a lookbook you could shop from?

A lookbook has its own rules. It controls pace. It gives one image the whole page, then places two side by side. It uses silence between statements. Those rules suit clothing that is meant to be considered rather than scrolled past.

### The role of architecture

The copy speaks of silk, linen, and wool the way an architect speaks of concrete, glass, and steel. The visual design follows that language:

- clear horizontal divisions;
- a consistent page gutter;
- tall image frames;
- thin borders instead of heavy boxes;
- deliberate asymmetry between columns.

### The role of editorial print

Printed fashion magazines contribute the typography: very large serif headings, small tracked captions, italic accents, and wide areas of empty paper.

### The role of the atelier

An atelier implies a small number of pieces made with care. The catalogue reflects that scale. Each product has its own description, material, origin, and set of sizes.

### The central idea

> The way a page moves can say as much about a label as the words written on it.

The design is successful when the pieces stay at the centre and the movement feels like part of looking at them.

---

## 03 / Creative direction

### Three references, one identity

| Influence | Contribution | Design result |
|:--|:--|:--|
| Architecture | Structure | Dividers, grids, and measured spacing |
| Editorial print | Voice | Serif display type and tracked captions |
| Fashion film | Pace | Reveals, parallax, and horizontal scenes |

Each influence has one job. Together they should read as a single calm voice.

### Architecture: structure

Architecture informs where things sit. It appears in:

- the centred logo with navigation and actions on either side;
- hairline dividers between content areas;
- two column layouts with an offset second column;
- staggered featured pieces;
- fixed aspect ratios for product photography.

### Editorial print: voice

Print informs how things sound and look:

- headlines in a light serif;
- italic second lines such as the word *Atelier* in the hero;
- uppercase labels with wide tracking;
- short, direct sentences;
- large quotations for campaign manifestos.

### Fashion film: pace

Film informs how things arrive:

- the hero photograph eases from a slightly larger scale;
- headlines rise from behind a mask;
- text fades upward as it enters the screen;
- campaigns pass across the viewport.

### Combining the influences

Too much structure turns the page into a spreadsheet. Too much display type makes it hard to scan. Too much motion makes a shop tiring to use. The direction depends on keeping those three in balance.

---

## 04 / Interface architecture

### Three layers, one experience

```text
+------------------------------------------------------------+
|                                                            |
|                         LAYER 03                           |
|                                                            |
|                       MOTION LAYER                         |
|                                                            |
|       smooth scroll / reveals / parallax / transitions     |
|                                                            |
+------------------------------------------------------------+
|                                                            |
|                         LAYER 02                           |
|                                                            |
|                       MAIN WEBSITE                         |
|                                                            |
|        collections / lookbook / products / ordering        |
|                                                            |
+------------------------------------------------------------+
|                                                            |
|                         LAYER 01                           |
|                                                            |
|                     FOUNDATION LAYER                       |
|                                                            |
|              palette / typography / spacing                |
|                                                            |
+------------------------------------------------------------+
```

### Layer responsibilities

| Layer | Responsibility | Main question |
|:--:|:--|:--|
| 01 | Foundation | What should every page have in common? |
| 02 | Main website | What can the visitor see and do? |
| 03 | Motion | How does the page respond to scrolling and input? |

### How it maps to the code

| Layer | Location in `frontend/src` |
|:--|:--|
| Foundation | `styles/` and `layouts/` |
| Main website | `pages/`, `components/`, and `lib/` |
| Motion | `animations/`, `components/home/`, and `components/lookbook/` |

### Why separate the layers?

A palette change should not require rewriting a page. A new product should not need a new animation. Keeping the responsibilities apart makes each change easier to review.

---

## 05 / Foundation layer

### Paper, ink, and space

The foundation is a warm ivory page with near black text. It behaves like good paper: present, but never competing with the photography.

### Responsibilities

- Define colour, type, spacing, and transition values as CSS custom properties.
- Serve the three typefaces from the project itself through Fontsource.
- Provide shared navigation, footer, cart, wishlist drawer, and back to top button.
- Keep page changes continuous with Astro view transitions.
- Supply page metadata, social previews, and structured data.

### The shared layout

`BaseLayout.astro` wraps the pages. It loads the global styles, mounts the navigation and footer, and starts smooth scrolling. The navigation gains a soft translucent background after the visitor scrolls past the top.

### Foundation review

1. Is text readable on every surface it appears on?
2. Do headings use the display face consistently?
3. Does the gutter stay the same between related sections?
4. Do new components use the existing tokens?
5. Does the navigation stay legible above photographs?

---

## 06 / Main website

### The primary experience

The main layer holds the story and the shop. Its pages are generated ahead of time as static HTML, with React used where a visitor needs to interact.

### Home

The home page has three parts:

- a full screen hero with the name and the word *Atelier*;
- a manifesto that begins with a belief in the timelessness of form;
- an exclusive selection of three pieces with a link to all collections.

### Collections

| Collection | Season code | Theme |
|:--|:--:|:--|
| Lumière | SS25 | Light, whites, beiges, and soft gold |
| Ombra | AW25 | Charcoal, black, and dark burgundy |
| Terra | RE25 | Earth tones and organic textures |

Each collection page has a hero, a manifesto, a horizontal sequence of looks, and its pieces.

### Lookbook and campaigns

The lookbook, titled *The Edit*, lines up six campaigns. Each campaign opens a page with a full screen image, a short manifesto, and the related pieces.

### Product pages

The catalogue holds thirteen pieces. A product page shows:

- one or more photographs;
- name, price, description, material, and origin;
- a list of available sizes;
- a size guide drawer with bust, waist, and hip measurements;
- an add to cart button that stays inactive until a size is chosen;
- a wishlist button.

### Atelier and help pages

The atelier page covers philosophy and textile craft. Separate pages cover contact, shipping and returns, garment care, privacy, and terms.

### Ordering flow

```text
   CHOOSE A PIECE
         |
         v
    SELECT A SIZE
         |
         v
     ADD TO CART
         |
         v
  NAME AND ADDRESS NOTE
         |
         v
  PREPARED TELEGRAM MESSAGE
         |
         v
  VISITOR PRESSES SEND
```

The cart is saved in the browser under `vantachile-cart`, so it remains after a reload. The contact form works in a similar way and opens Telegram with the entered text.

### Accounts and wishlist

The code includes Firebase sign in and a wishlist stored in Firestore. Both need a configured Firebase project. The current Pages workflow passes no Firebase variables, so these features are not active in that build. The catalogue then comes from the local data file.

### Main website principle

Photography may lead, but the price, size, and next step must always be easy to find.

---

## 07 / Motion layer

### Movement as part of the story

Motion is built with GSAP, ScrollTrigger, and Lenis.

| Effect | Where | Behaviour |
|:--|:--|:--|
| Smooth scrolling | Shared layout | Lenis eases wheel movement |
| Hero entrance | Home | Image settles, then two title lines rise |
| Pointer drift | Home | Hero image follows the cursor slightly |
| Title parallax | Home | Title lines leave at different speeds |
| Text reveal | Home, collections, products | Content fades upward into view |
| Staggered parallax | Home selection | Three pieces drift at separate rates |
| Image parallax | Look cards | The photograph moves inside its frame |
| Pinned sequence | Collection pages | Looks move sideways while the section is held |
| View transitions | Between pages | Navigation without a hard visual cut |

### Feedback should be useful

Adding a piece changes the button to a confirmation and opens the cart drawer. A selected size is marked with weight, background, and a check.

### Restraint

Not every element moves. Long reading areas such as care instructions and privacy text stay calm.

### Motion review

- Does the movement guide the eye to something?
- Can the text be read while it is moving?
- Is scrolling still predictable?
- Are scroll triggers cleared when the page changes?
- Does the page remain usable on a slower device?

---

## 08 / Lookbook effect

### Sideways travel from ordinary scrolling

The signature idea of the project is the lookbook corridor. The visitor keeps scrolling down, while the campaigns move from right to left like prints along a gallery wall.

### The visual relationship

```text
        VERTICAL SCROLL
               |
               v
   +-----------------------------+
   |        VIEWPORT             |
   |  [look 1] [look 2] [look 3] |  ---->  [look 4] [look 5] [look 6]
   |                             |
   +-----------------------------+
        HORIZONTAL MOVEMENT
```

### How it works

On the lookbook page, a tall outer section holds a sticky screen. Scroll progress is converted into a horizontal offset of the inner track. Collection pages use a related idea with a GSAP pinned timeline.

### Why use it?

A horizontal sequence invites comparison between looks and gives each image a large frame. It also marks the lookbook as a different kind of page from the catalogue.

### Use it selectively

If every section moved sideways, visitors would lose their sense of position. The effect is kept for looks and campaigns.

### Questions to ask

1. Is the first look visible as soon as the page opens?
2. Does the last look arrive fully before the section ends?
3. Does the height update after the window is resized?
4. Does it work with a trackpad, a wheel, and touch?
5. Can keyboard users still reach every campaign link?

---

## 09 / Visual system

### Colour

| Token | Value | Role |
|:--|:--:|:--|
| Noir | `#0A0A0A` | Text and primary buttons |
| Ivory | `#F5F0EA` | Page background |
| Smoke | `#F0EBE3` | Secondary sections |
| Linen | `#E8DDD0` | Dividers and borders |
| Stone | `#8C7B6B` | Supporting text |
| Gold | `#C9A96E` | Selection and focus accents |
| Gold light | `#E2C99A` | Softer accent |

### Typography

| Face | Role |
|:--|:--|
| Cormorant Garamond | Headlines, wordmark, and quotations |
| Jost | Body text, labels, navigation, and prices |
| JetBrains Mono | Reserved for technical details |

### Composition

Images use tall ratios such as 3:4 and 4:5. Featured columns start at different heights. Text blocks are kept narrow, while photographs are allowed to be wide.

### Surface roles

| Surface role | Responsibility |
|:--|:--|
| Page | Ivory base for reading |
| Section | Smoke to separate groups of content |
| Drawer | Cart, wishlist, and size guide without leaving the page |
| Image overlay | Dark gradient that keeps captions readable |

### Visual quality checklist

| Area | Review question |
|:--|:--|
| Hierarchy | Is the piece or headline noticed first? |
| Contrast | Is small stone text still readable? |
| Spacing | Do images have room around them? |
| Alignment | Do captions share a baseline within a row? |
| Imagery | Do photographs match the mood of their collection? |
| Consistency | Do similar buttons look alike? |
| Restraint | Is gold still a detail rather than a background? |

---

## 10 / Interaction principles

### An interface should respond with intention

### Clarity

Buttons say what they do: *Select a size*, *Add to cart*, *Order on Telegram*.

### Continuity

The cart opens as a drawer over the current page, so the visitor keeps their place.

### Restraint

Choosing and ordering should never wait for a long animation.

### Consistency

The cart and size guide share one drawer component with a title, a close action, and contained keyboard focus.

### Honesty

The order form opens Telegram with a prepared message. Nothing is sent until the visitor presses Send there.

### Interaction states

| State | What should be clear |
|:--|:--|
| Default | What the element is and what it does |
| Hover or focus | Which element is being targeted |
| Selected | Which size is chosen |
| Disabled | Why an action is not yet available |
| Complete | That a piece was added |
| Empty | What to do when the cart has no items |
| Error | That something failed and can be tried again |

---

## 11 / Information architecture

### A small site with clear routes

| Route | Purpose |
|:--|:--|
| `/` | Home story and featured pieces |
| `/collections` | All three collections |
| `/collections/[slug]` | One collection |
| `/lookbook` | All campaigns |
| `/campaigns/[id]` | One campaign |
| `/products/[id]` | One piece |
| `/atelier` | Philosophy and craft |
| `/cart` and `/checkout` | Review and order |
| `/wishlist` and `/login` | Saved pieces and account |
| `/contact` | Message and Telegram link |
| `/shipping`, `/care`, `/privacy`, `/terms` | Help and policies |

On GitHub Pages these routes live under the `/atelier/` folder.

### Navigation

The header holds Collections, Lookbook, and Atelier, with wishlist, cart, and account actions. The footer repeats the main routes and adds help pages, Telegram, and email.

### Organising a section

1. A heading that names the subject.
2. A short line that explains it.
3. The photographs or information.
4. A clear next destination.

### Avoiding unnecessary density

Do not add badges, banners, or repeated calls to action where a single link is enough.

---

## 12 / Responsive experience

### The composition adapts to the screen

### Wide screens

Columns sit side by side, the featured pieces drift at different speeds, and the navigation is shown in full.

### Narrow screens

Columns stack, the featured parallax is switched off at 768 pixels and below, and the navigation moves into a full screen menu that slides in from the right.

### Responsive review

| Check | Expected result |
|:--|:--|
| Navigation | Menu opens, closes, and keeps focus inside |
| Headlines | Large words do not run off the screen |
| Images | Frames keep their ratio |
| Drawers | Use the full width on a phone |
| Forms | Fields stack and stay easy to tap |
| Lookbook | Every campaign remains reachable |
| Overflow | No accidental sideways scrolling |

---

## 13 / Accessibility and comfort

### A distinctive storefront should remain usable

### Readability

Small tracked captions are part of the style, and they need the most care. Check them over photographs and pale surfaces.

### Keyboard use

The cart drawer, size guide, and mobile menu contain focus. Controls should show a visible focus state.

### Motion preferences

A CSS rule shortens CSS animations and transitions when reduced motion is requested. It does not currently stop GSAP or Lenis movement. That is a worthwhile next improvement.

### Images

Product and campaign photographs need alternative text that names what is shown.

### Practical review

- [ ] Text can be read against its background.
- [ ] Selection is not shown by colour alone.
- [ ] Controls have clear names.
- [ ] Keyboard focus is visible.
- [ ] Reduced motion is respected by scripted animation.
- [ ] The page can be zoomed without losing content.

---

## 14 / Design decisions

### Why an editorial layout?

Clothing is judged by eye. Large photography and calm type help a visitor look properly.

### Why a warm neutral palette?

It lets the colours of each piece and collection stand out.

### Why scroll driven movement?

Scrolling is something every visitor already does, so it can carry the story without new controls.

### Why Astro?

Most of the content can be delivered as static HTML. React is loaded for the parts that need it, such as the cart and product controls.

### Why Telegram for orders?

A small atelier can answer each request personally, and a static site needs no payment server for it.

### Why local catalogue data?

The site can be built and published without a database. Firestore remains an option when one is configured.

---

## 15 / Development approach

### Stack

| Area | Tools |
|:--|:--|
| Site | Astro 7, TypeScript |
| Components | React 19 |
| Styling | Tailwind CSS 3, PostCSS through Astro |
| State | Zustand |
| Motion | GSAP, Lenis |
| Validation | Zod |
| Optional services | Firebase, Stripe |
| Testing | Vitest, Testing Library, jsdom |
| Search and speed | Sitemap integration, Critters critical CSS |

### Project structure

```text
atelier/
├── .github/workflows/      deploy and SEO audit
└── frontend/
    ├── public/             images, favicon, robots.txt, llms.txt
    ├── scripts/            Pages path fix and data seeding
    ├── server-api/         optional server handlers
    └── src/
        ├── animations/     scroll and reveal helpers
        ├── components/     interface pieces
        ├── layouts/        shared page shell
        ├── lib/            data, stores, security helpers
        ├── pages/          routes
        └── styles/         tokens and global CSS
```

The handlers in `server-api/` are not part of the static GitHub Pages build.

### Iteration

Scroll effects behave differently inside a full page than in isolation. Review every motion change from the top of the page to the footer.

---

## 16 / Working with the project

### Run it locally

You need Node.js 22.

```bash
git clone https://github.com/vantachile/atelier.git
cd atelier/frontend
npm ci
npm run dev
```

### Useful commands

| Command | Purpose |
|:--|:--|
| `npm run dev` | Start the development server |
| `npm run build` | Create the static site in `dist/` |
| `npm run preview` | Serve the built site |
| `npm test` | Run the tests |
| `npm run test:coverage` | Run tests with coverage, after adding the Vitest coverage provider if asked |

### Where to change content

| Content | File or folder |
|:--|:--|
| Products, collections, campaigns | `src/lib/mock/data.ts` |
| Home sections | `src/components/home/` |
| Navigation and footer | `src/components/layout/` |
| Colours and spacing | `src/styles/tokens.css` |
| Photographs | `public/assets/` |

The home selection is written directly in `HomeFeatured.tsx`. Update it together with the catalogue when a featured piece or price changes.

### Adapting the identity

**Replace the identity.** Update the name, links, favicon, and structured data.

**Replace the photography.** Use images you have the right to publish.

**Review the catalogue.** Check prices, materials, sizes, and availability.

**Review the policies.** Make shipping, returns, privacy, and terms match how you actually work.

**Test the journey.** Go from the home page to a prepared order on both desktop and phone.

---

## 17 / Quality review

### Content review

- [ ] All visible text is in one language.
- [ ] The wordmark is consistent in the header and footer.
- [ ] Prices match between the home page and product pages.
- [ ] Contact details are correct.
- [ ] External links open the intended destinations.

### Visual review

- [ ] Photographs load and keep their proportions.
- [ ] Captions remain readable over images.
- [ ] Spacing is consistent between sections.
- [ ] Drawers sit above the page content.

### Interaction review

- [ ] A size must be chosen before adding to cart.
- [ ] The cart total follows quantity changes.
- [ ] The cart survives a reload.
- [ ] The Telegram message contains the pieces, sizes, and total.
- [ ] Unavailable account features fail gracefully.

### Responsive review

- [ ] The mobile menu opens and closes.
- [ ] No text is clipped.
- [ ] The lookbook reaches its final campaign.
- [ ] The footer is reachable wherever it is shown.

### Maintenance principle

Make one deliberate change, build the site, and walk through the affected pages before publishing.

---

## 18 / Privacy and responsibility

### Keep private information private

Never commit:

- passwords;
- private keys;
- access tokens;
- `serviceAccountKey.json`;
- `.env` files;
- customer names, addresses, or order messages.

Variables that begin with `PUBLIC_` are included in the code sent to the browser. Do not place secrets in them.

### Orders and personal data

The order and contact forms place what the visitor typed into a Telegram link. Tell visitors this, and keep the Privacy page in line with what the published site really does.

### Assets and attribution

Check the source and usage terms of every photograph before reusing it. The same applies to brand marks and copy.

If a secret has been committed, revoke or rotate it. Deleting it from the latest version does not remove it from the history.

---

## 19 / Publishing

### GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the `frontend` folder and publishes `frontend/dist`.

```text
       SOURCE CHANGES
              |
              v
    MAIN OR MASTER BRANCH
              |
              v
        GITHUB ACTIONS
              |
              v
   ASTRO BUILD AND PATH FIX
              |
              v
         GITHUB PAGES
              |
              v
        PUBLIC WEBSITE
```

### General publishing sequence

1. Make changes to the project.
2. Run the tests and a local build.
3. Commit the changes.
4. Push to the publishing branch.
5. Wait for the workflow to finish.
6. Open the public site and check the result.

The `scripts/pages-base.mjs` step adds the repository folder to internal links and asset paths, so they work at `/atelier/`.

### After publishing

Check the home page, one collection, the lookbook, one product, the cart, and the order form.

---

## 20 / Troubleshooting

### The workflow failed

Open the **Actions** tab, select the failed run, and read the first failing step.

### The site shows an old version

Confirm that the newest run finished successfully, then refresh without cache.

### An image or link is missing

Check the file name and capitalisation. If a new top level route was added, also add it to the route list in `scripts/pages-base.mjs`.

### Sign in or wishlist does not work

These need the `PUBLIC_FIREBASE_*` variables at build time and a configured Firebase project.

### Where to investigate

| Symptom | First place to check |
|:--|:--|
| Workflow failure | GitHub Actions logs |
| Broken path on Pages | `scripts/pages-base.mjs` |
| Missing image | `public/assets/` and the file path |
| Wrong product details | `src/lib/mock/data.ts` |
| Scroll effect stuck | Browser console and ScrollTrigger cleanup |
| Empty cart after visit | Browser storage settings |

---

## 21 / Credits

### This version

**vantachile**

This version of the storefront is published by vantachile.

An earlier version of the design, visible in the recordings kept in `frontend/public/assets`, was presented in Spanish as **Forma Atelier**. This note does not claim authorship of that earlier work.

### Third party material

The project builds on open source libraries, including Astro, React, Tailwind CSS, GSAP, Lenis, and Zustand. Each remains under its own licence. Typefaces are delivered through Fontsource.

### Reuse

The repository does not include a licence file. Ask before reusing the code, design, or images, and check the terms of any third party material.

---

## 22 / Contact

<div align="center">

### Interested in the project?

For questions, collaboration, or a conversation about the atelier:

<br />

[![Telegram](https://img.shields.io/badge/Telegram-@vantachile-0B1224?style=for-the-badge&logo=telegram&logoColor=2F8CFF)](https://t.me/vantachile)

[![GitHub](https://img.shields.io/badge/GitHub-@vantachile-0B1224?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vantachile)

<br />

**Cut with intention. Finished with care.**

<sub>vantachile / independent digital atelier</sub>

</div>
