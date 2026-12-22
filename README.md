# call-ur-mom-site

Static marketing site for [call-ur-mom.com](https://call-ur-mom.com), served by GitHub Pages.

- `index.html`: landing page (static port of the home page design from Claude Design). Near the end it has a FAQ, whose questions and answers are repeated word for word in the FAQPage data in its `<head>` (change both together, and only to say what the shipped app, `privacy.html` and `terms.html` say), and a "From the blog" section with the three newest letters
- `about.html`: the about page for Cameron, who writes the blog. It uses the blog's "Letters home" look (`blog.css`): a letter card with serif headings and a large portrait (`blog/cameron-portrait.jpg`) beside the heading and intro from 640px, or full width below the intro on phones. Every post's byline links here, and its Person data (`https://call-ur-mom.com/about.html#cameron`) is the `author` in each post's BlogPosting data. Its LinkedIn link is the Person's `sameAs`
- `privacy.html`: privacy policy for the iOS app
- `terms.html`: terms of use for the iOS app (Apple's standard EULA plus subscription, free-trial and invite terms)
- `support.html`: the support page, at /support for the App Store listing's support URL: contacting us, the subscription, deleting your account and invites. Every page's Support link goes here
- `blog/index.html`: the blog index ("Letters home"), at /blog/: the newest letter as a featured card, then every earlier letter as a card. Its Blog data in `<head>` lists every post
- `blog/feed.xml`: the blog's RSS feed, newest first. Every page except Privacy, invite and 404 links it in `<head>` with `<link rel="alternate" type="application/rss+xml">`
- `blog/post-template.html`: the page every new post starts from (not linked or indexed)
- `blog/<slug>/index.html`: one folder per post, so its URL is /blog/<slug>/
- `blog/cameron.jpg`: the author photo shown next to "Love, Cameron" and in each post's byline
- `blog.css`: the blog's light paper theme (Fraunces headings, letter cards, stamp), loaded only by blog pages and the about page, after `site.css`. Those pages are light only, while the rest of the site is dark
- `fonts/`: Fraunces, self-hosted (Latin subset, roman and italic) under the SIL Open Font License in `fonts/OFL.txt`. Don't load it from Google Fonts, which would send each visitor's IP address to Google
- `site.css`: tokens, buttons, header, footer and the Privacy, Terms, Support and 404 page styles shared by every page
- **Footer:** every page's footer links the Blog, About, Privacy policy, Terms of Use and Support pages, and the company's Instagram, TikTok and Facebook accounts (the same ones as the Organization `sameAs` on the home page) as icon links. The icons are the brands' own glyphs from [Simple Icons](https://simpleicons.org) (CC0), inline SVG with `fill="currentColor"` so they take each footer's link color. Don't redraw or recolor them beyond that. Each icon link has an aria-label such as "call-ur-mom on Instagram". Change all the footers together
- **App Store links:** the nav button and every Download button go to https://apps.apple.com/app/id6835725737 (no country code, so Apple opens the visitor's own store). Every page except invite also has the Smart App Banner tag (`apple-itunes-app`) in its `<head>`, which Safari on iPhone shows as a banner. The invite page has its own App Store button beside the code
- `store-links.js` and `tools/check_store_links.py`: see "Tracking App Store downloads"
- `sitemap.xml` and `robots.txt`: tell search engines which pages exist
- `404.html`: the page GitHub Pages shows for any address that doesn't exist
- `invite.html` and `invite.js`: the invite page at /invite?code=K7Q4MZ that invite links open when the app isn't installed. It shows a code only when it has the server's format (6 characters from `23456789ABCDEFGHJKMNPQRSTUVWXYZ`), and otherwise shows just the App Store button. Not in the sitemap, and marked noindex
- `.well-known/apple-app-site-association`: tells iOS to open /invite links in the release app. Xcode `.dev` builds aren't listed, so test links on TestFlight. GitHub Pages serves this dot-folder because of `.nojekyll`. Apple's CDN caches it, so check https://app-site-association.cdn-apple.com/a/v1/call-ur-mom.com after changing it
- `favicon.ico`, `favicon-96.png` and `apple-touch-icon.png`: the site icon, made from the app icon. Every page links all three in its `<head>`
- `og-image.png`: the 1200×630 preview card shown when the home page is shared in a message or post
- `CNAME`: custom domain for GitHub Pages

No build step. Preview locally with `python3 -m http.server` and open http://localhost:8000. Pages use root-relative links (`/site.css`), so serve from the repo root rather than opening files directly.

The site has no analytics, cookies or third-party scripts. Adding any needs a privacy policy update first.

## Tracking App Store downloads

Each App Store link on the site carries a campaign name, and Apple counts the downloads, sales and subscriptions that follow. The site itself collects and stores nothing.

    https://apps.apple.com/app/id6835725737?pt=129691778&ct=web_home&mt=8

- **`pt`** (129691778) is the developer account's provider token, from App Store Connect. It's the same in every link.
- **`ct`** is the campaign name: up to 30 of `a-z`, `0-9` and `_`. Each placement has its own.
- **In HTML**, write `&amp;` for each `&`. The App Store URLs in the home page's structured data stay plain.
- **Check:** `python3 tools/check_store_links.py` fails if a link or Smart App Banner is missing its `pt` or `ct`. Run it before opening a PR.

| `ct` | Where |
|---|---|
| `web_home`, `web_home_footer` | the home page's top and bottom buttons |
| `web_nav` | the nav's Download button, on every page |
| `web_blog_index`, `web_support`, `web_404` | the button or link on that page |
| `web_blog_<short name>` | a post's P.S. button: `why_built`, `keep_meaning`, `reminders`, `moved_away`, `screen_time`, `launch` |
| `web_blog_launch_top`, `web_blog_launch_mid` | the App Store badges at the top and middle of the launch post |
| `web_invite` | the invite page |
| `web_banner` | the Smart App Banner |
| `utm_<source>_<campaign>` | anyone who arrived from an ad or post, as below |

`privacy.html` is left out: its Download button and banner are plain.

**Ads and posts that land on the site:** add a source and a campaign to the address:

    https://call-ur-mom.com/?utm_source=instagram&utm_campaign=holiday_1

`store-links.js` changes that visitor's App Store links to `utm_instagram_holiday_1`, and passes the two values on when they open another page of the site. Use letters, numbers, `_`, `-` and `.`; a value with anything else is ignored (spaces become `_`). Keep the source and campaign to 25 characters together, because the name is cut at Apple's limit of 30. For a post that links straight to the App Store, use an App Store link with its own `ct` instead.

**Reading results:** App Store Connect > the app > Analytics > Acquisition > Campaigns. A campaign appears after about a day and first-time downloads from at least five people, so small placements may never show. Acquisition > Sources > Web Referrer also shows visits from call-ur-mom.com in Safari.

**Not counted:**
- Downloads more than 24 hours after the tap. If someone taps several campaign links, the last one gets the credit.
- Ad credit when someone comes back later without the ad's address, goes through the privacy policy first, or has JavaScript off. The button they tap still counts under its own name, except the privacy policy's.
- Ad credit on the Smart App Banner, which always counts as `web_banner`. Apple says banners can carry the tokens but doesn't document how, and developers disagree on whether `affiliate-data` reports.
- Apple Ads, which go straight to the App Store and are reported in Apple Ads.

## Adding a blog post

Posts are letters, numbered in the order they went live: No. 1 is the oldest. Each one has a short **excerpt** (one line from its opening, shown on the letter cards) and a **pull quote** (one sentence lifted out of the post). Both also sit at the top of the post's page in Notion.

1. **Pick the slug**, the post's URL: lowercase words joined by hyphens, e.g. `why-i-built-call-ur-mom` for /blog/why-i-built-call-ur-mom/. Don't change it after the post is live.
2. **Copy the template:** `mkdir blog/<slug> && cp blog/post-template.html blog/<slug>/index.html`
3. **Fill it in.** Replace every `{{...}}` placeholder, including the title, description, slug, dates and photo in the `<head>`. Then delete the `<meta name="robots" content="noindex">` line and the instruction comments. `grep -n '{{' blog/<slug>/index.html` should print nothing.
   - **Number:** one more than the newest letter on the blog index.
   - **Pull quote:** cut the sentence out of its paragraph and put the `pull-quote` block right after that paragraph, so it isn't printed twice.
   - **Keep reading:** the new post is the newest, so its two cards are the two letters before it.
   - **Dates:** set `datePublished`, `article:published_time` and the `<time>` to the day it goes live. Everything except the `<time>` also needs a time and timezone, at 12:00 UTC like the feed (e.g. `2026-11-29T12:00:00+00:00`), or Google's Rich Results Test warns. `dateModified` and `article:modified_time` start as the same day. Change them only when the post's words change later, not for markup-only edits, and bump its sitemap `<lastmod>` with them.
   - The author, breadcrumb and feed tags are already in the template, and the same `{{...}}` placeholders fill in the breadcrumb's title and URL.
   - Keep the "Love, Cameron" sign-off and the P.S. as they are, apart from the `{{short name}}` in the P.S. button's link: up to 21 of `a-z`, `0-9` and `_`, such as `moved_away`. Add it to the table in "Tracking App Store downloads".
   - Link to post 1 (/blog/why-i-built-call-ur-mom/) near the top or bottom.
4. **Add the photo** to `blog/<slug>/`. The repo is public, so remove its location first: export it from Photos with Location Information turned off, or in Preview use Tools > Show Inspector > GPS > Remove Location Info. Resize it with `sips -Z 1600 blog/<slug>/photo.jpg`, check `mdls -name kMDItemLatitude blog/<slug>/photo.jpg` prints `(null)`, and set the `<img>` width and height to the size `sips -g pixelWidth -g pixelHeight` reports. For a phone screenshot, add `class="phone-shot"` to the `<figure>` so it shows at phone size instead of the full column width. For a tall (portrait) photo, use `class="portrait"`, which caps it at 480px wide. For a before-and-after pair, put both `<img>`s in a `<div class="pair">` inside one `<figure>`: side by side on wider screens, stacked on phones.
5. **Update the blog index** (`blog/index.html`):
   - Move the current featured letter to the top of "Earlier letters", using the commented example card: its number, short date (`Nov 29`), title and excerpt.
   - Put the new post in the featured card: number, full date, title, excerpt, and both links.
   - Add the post to the top of `blogPost` in the Blog data in `<head>`: headline, URL, `datePublished` (with the time, as above) and the author reference, like the others.
6. **Update the previous newest post's Keep reading cards.** It used to show the two letters before it. Now it shows the new post as "Next · No. N" and the letter before it as "Previous · No. N".
7. **Add it to the feed** (`blog/feed.xml`): copy an `<item>` to the top of the list, with the title, link, the same URL as the `guid`, the publish date as `pubDate` at 12:00 UTC (e.g. `Sun, 29 Nov 2026 12:00:00 +0000`, with the right weekday), and the post's meta description as the `description`.
8. **Update the home page's "From the blog"** (`index.html`): the new post becomes the first card (it keeps `step-first`), and the oldest of the three cards drops off. Each card has the full date, title, link and the excerpt from the blog index.
9. **Add it to `sitemap.xml`:**
   ```xml
   <url><loc>https://call-ur-mom.com/blog/<slug>/</loc><lastmod>YYYY-MM-DD</lastmod></url>
   ```
   Then bump the `<lastmod>` of `/` and `/blog/` to the same day, since both now show the new post. If you later edit a post's words, update its `<lastmod>` and `dateModified`. Markup-only changes don't bump either, or Google stops trusting `lastmod`.
10. **Preview** with `python3 -m http.server`, check the post and the blog index at phone width, then open a PR. The post goes live when the PR merges.
