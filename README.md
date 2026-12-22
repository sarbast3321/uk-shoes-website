# UK SHOES — Website

A modern storefront for **UK shoes 🇬🇧 👟 (@uk.shoess)**, the shoe store in Kani Mohammadke, Duhok, Iraq.

## Run it

Just open `index.html` in a browser, or serve the folder with any static server:

```
npx serve .
# or
python -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Pages

- **Home** — animated hero, featured drops, category grid, story, CTA
- **Collection** — filter by category, sort by price/rating, search
- **Product** — gallery, size/colour selection, quantity, add to bag
- **About** — story, values, timeline
- **Contact** — store details, map, contact form
- **Admin** — full management panel

## Admin panel

Open `#/admin` (or click **Admin** in the header).

- Username: `admin`
- Password: `ukshoes2026`

Change these in `js/admin.js` (the `adUser` / `adPass` check) before going live.

Admin features:
- **Overview** — product count, orders, store value, low-stock alerts, recent activity
- **Products** — add, edit, delete, search products; set featured status, stock, prices, sizes, colours, images
- **Orders** — view orders, advance status (new → processing → shipped → done), delete
- **Messages** — read/delete contact form submissions
- **Settings** — edit store name, location, phone, email, hours, map coordinates; maintenance and featured toggles

All data is stored in the browser's `localStorage` (keys `ukshoes_v1`, `ukshoes_cart`, `ukshoes_favs`). Clearing site data resets it to the sample catalog.

## Customising

- Sample products: `js/data.js` → `DEFAULT_PRODUCTS`
- Store details: `js/data.js` → `DEFAULT_STORE` (or edit in Admin → Settings)
- Colours/theme: `css/style.css` → the `:root` variables
- Transition style: `css/style.css` → "view transitions" section

## A note on Instagram data

Instagram requires a login to read individual post captions, so the site uses the store's public profile details (name, bio handle, follower/post counts, location and phone) plus a realistic sample catalog. Replace the sample products with your real inventory through the Admin panel. The profile picture from Instagram is saved at `assets/profile.jpg`.

## Motion

Uses the browser View Transitions API for morphing page changes, with a CSS fallback. Also includes morphing gradient blobs, staggered scroll reveals, a floating hero shoe, marquee, magnetic buttons and reduced-motion support.


## Add YOUR real items from Instagram

Instagram does not allow anonymous access to post lists, so I added a small importer that reads posts you choose:

1. Open `tools\posts.txt` and paste your post/reel links (one per line), e.g.
   `https://www.instagram.com/p/ABC123xyz/`
2. Double-click **IMPORT-MY-ITEMS.bat** (or run `node tools/import-instagram.js`)
3. Refresh the website — your items appear first in the shop, with their real photos and captions.

The importer writes to `js/imported-products.js`. Set prices and stock in **Admin → Products**.


## Uploading product photos from your device

In **Admin → Products**, click **Add product** (or edit one). Under **Main photo**, click **Choose photo** and pick an image from your computer or phone — no URL needed. You can also add multiple extra photos with **Add photos**.

Photos are automatically resized and compressed in your browser, then saved with the product. Remove a photo with **Remove**. You can still paste an image URL if you prefer.


## Edit the Home screen yourself (new)

In **Admin → Home Page** you get a full editor for the home screen with a **live preview** on the right. Change any text, heading, button label, statistic, badge, or paragraph, and upload photos straight from your computer or phone:

- **Header & Navigation** — logo text, every menu label, search placeholder
- **Hero Section** — eyebrow, the three title lines, description, buttons, all three stats, both floating badges, scroll hint, and the hero shoe photo
- **Moving Text Bar** — the scrolling words
- **Featured / Category / Story / Final Banner / Footer** — all headings, descriptions, links and photos

Click **Save changes** to update the real website and the preview. **Reset to default** restores the original content. Works when you open `index.html` directly too.

## Visual polish

The site now includes a scroll progress bar, cursor-following hero spotlight, grid lines, richer glass surfaces, light-sweep buttons, tactile product cards, an acid-green closing banner with giant lettering, animated footer socials, and elevated admin panels — all with reduced-motion support.


## Your logo & colour theme

Your logo photo (`photo_2026-12-21_22-15-03.jpg`) is saved as `assets/logo.jpg` and appears as the **favicon**, in the **loading screen**, in the **header**, in the **footer**, on the **About page**, and on the **admin login**. The whole site now uses colours sampled from your logo:

- Royal blue `#2a5cff` — buttons, glows, hover states
- Golden yellow `#ffd23f` — headline accents, primary buttons, closing banner
- Cyan `#22d3ee` — secondary accent, badges, cart count
- Deep navy `#0a0b14` — page background

You can still change any of these from **Admin → Home Page** for text/photos, or edit the `:root` variables at the top of `css/style.css` for colours.
