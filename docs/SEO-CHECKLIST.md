# WexLogic: SEO, AEO and GEO checklist

The website side is done in code (see "Already on the site"). Rankings for the
brand name now depend mostly on the steps below, which only the owner can do,
because each needs your own login.

## 1. Do this first (day 1)

- [ ] **Deploy** the latest code to wexlogic.com.
- [ ] **Google Search Console** (search.google.com/search-console): add `wexlogic.com`
      as a Domain property, verify it with the DNS TXT record (or put the HTML-tag code
      in `.env` as `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=...` and redeploy),
      submit `https://wexlogic.com/sitemap.xml`, then use **URL Inspection → Request
      indexing** on the home page, /services, /work, /blog and /contact.
- [ ] **Bing Webmaster Tools** (bing.com/webmasters): import from Search Console
      (or use `NEXT_PUBLIC_BING_SITE_VERIFICATION`), submit the sitemap.
      Bing also feeds ChatGPT search and Copilot.
- [ ] **Google Business Profile** (business.google.com): create a "Marketing agency"
      profile with the exact name **WexLogic**, phone +91 77372 97548, website
      https://wexlogic.com, service area, hours, logo, and real work photos.
      This is what produces the brand panel on the right of Google results.

## 2. Brand profiles (the backlinks that matter for a name search)

Use the **same name, logo, one-line description, phone and website link** everywhere.
Each new profile URL should also be added to `SAME_AS` in `lib/seo.ts`, so Google and
AI assistants connect them to the website.

- [ ] Instagram @wexlogicofficial: put https://wexlogic.com in the bio *(already in `SAME_AS`)*
- [ ] Facebook Page
- [ ] LinkedIn Company Page, and founders/team list WexLogic as their employer
- [ ] YouTube channel (upload the reels and CGI ads with links to the site in descriptions)
- [ ] X (Twitter), Threads, Pinterest
- [ ] Behance and Dribbble (portfolio: posters, social creatives, logos)
- [ ] GitHub organization (for the development side)
- [ ] Agency directories: Clutch, GoodFirms, DesignRush, Sortlist
- [ ] Indian business listings: Justdial, Sulekha, IndiaMART
- [ ] Crunchbase company profile

## 3. Real backlinks from real work

- [ ] Ask every client (Garba Mega Utsav Fusion 3.0, Resonance 2k25, Vibrant Gujarat,
      Magma, Tokenarium...) to add "Designed / marketed by WexLogic" with a link,
      in their website footer, event page or Instagram bio/credits.
- [ ] Tag @wexlogicofficial and mention "WexLogic" in captions of every client post you make.
- [ ] Get listed as a partner on event pages and sponsor sections.
- [ ] Guest posts or interviews on local news and startup sites (Rajasthan/Gujarat media,
      YourStory-style startup blogs).

Avoid buying links or link packages: Google penalises them and they can push the site down.

## 4. Reviews and testimonials

- [ ] Ask happy clients for **Google reviews** on the Business Profile, and reply to each one.
- [ ] Replace the four testimonials on the home page with real ones (the current ones are
      placeholders with stock photos). Fake reviews can get the site penalised and break
      consumer-protection rules. Review/rating structured data was deliberately **not**
      added for this reason; add it only once the reviews are real.

## 5. AEO / GEO (answers in Google AI Overviews, ChatGPT, Perplexity, Gemini, Claude)

- [ ] Keep publishing a useful blog post every 1–2 weeks that answers a real client question
      ("How much does a Garba event campaign cost?", "Reels vs posts for events").
- [ ] Put the same facts everywhere: "WexLogic is a social media marketing and web
      development agency in Rajasthan, India." AI tools trust facts that match across sites.
- [ ] Get mentioned on other sites (directories, client sites, articles, Reddit/Quora answers).
      AI assistants recommend brands they see mentioned in many independent places.
- [ ] When you add a real street address, add it to `CONTACT` in `lib/seo.ts`.

## 6. Monthly check

- [ ] Search Console: Performance (queries containing "wexlogic"), Pages (indexing errors).
- [ ] Search "WexLogic" and "Wex Logic" on Google and Bing, and ask ChatGPT/Perplexity
      "What is WexLogic?" to see what they say.

---

## Already on the site (done in code)

- Titles and descriptions for every page, focused on "WexLogic" + social media marketing
  and web development; fixed duplicated "WexLogic | WexLogic" titles; removed the
  unsupported "India's #1" claim.
- Structured data (JSON-LD): Organization/ProfessionalService and WebSite on every page,
  BlogPosting on posts, Service on service pages, CreativeWork on projects, FAQPage on
  Contact, breadcrumbs and lists everywhere.
- Share image (`/opengraph-image`) for WhatsApp, Facebook, LinkedIn and X previews.
- `sitemap.xml` with priorities, `robots.txt` that welcomes Google, Bing and AI crawlers,
  `llms.txt` (a plain-text summary for AI assistants), and a web app manifest.
- Brand facts live in one file: `lib/seo.ts`.
