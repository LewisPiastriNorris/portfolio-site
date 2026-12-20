# Portfolio website: project rules and plan

## Who this is for
The owner is a writer, not a developer. They're building a portfolio site to host on Vercel.
Their main goal is to **learn how to track how their content performs**.

## Rules for Claude (always follow these)
1. **Plain English.** Explain every step without jargon. If a technical term can't be avoided, define it in one sentence the first time.
2. **One step at a time.** Do one step, explain what it did and why, then stop and check in before the next one.
3. **Ask before publishing anything.** That includes deploying to Vercel, pushing to GitHub, making anything public, connecting a domain, and turning on analytics. Say exactly what will happen, then wait for a clear yes.
4. **Never invent facts about the owner.** No made-up bio details, job titles, clients, results, numbers, quotes or testimonials. Where real content is still missing, use a clearly marked placeholder like `[YOUR BIO HERE]` and ask for it.
5. **Never rewrite the owner's writing unless asked.** Use their text exactly as given. Suggestions are fine, but offer them separately and only apply them with permission.
6. **Don't build ahead of the plan.** Follow the phases below in order and don't skip ahead without asking.

## What we know (from the owner)
- **Audience:** hiring managers, CMOs, content managers, marketing managers and recruiters.
- **Work to show:** 6 pieces of content, all published elsewhere.

## Assumptions (NOT confirmed; ask the owner to confirm or correct)
- **Goal:** mainly a full-time in-house content or marketing writing role, possibly with freelance work too (assumed from the audience).

## Site plan (the owner's plan, approved)
- **Built with:** Astro.
- **Articles:** each article is its own Markdown file, so the owner can add new ones easily.
- **Pages:**
  - Home
  - About
  - Articles
  - One page per article
  - Contact
  - Privacy
- **Must:**
  - work well on phones
  - be accessible
  - use very little JavaScript
- **Design:** custom, based on the owner's answers:
  - **Colours:** taken from the owner's mural photo (IMG_0367_3.jpg)
    - **Only two colours, the owner's choice:** the blue and the deep red. Don't use the orangey wall red.
    - **Blue `#113076`:** text, headings and links (12.3:1 contrast on white).
    - **Deep red `#B92B20`:** labels, buttons and accents (6.1:1 contrast on white, so it's fine for small text too).
    - **Background:** white, with light grey `#F5F5F7` for alternating sections.
  - **Fonts:** clean sans-serif. Use the device's built-in system font (Apple's San Francisco on iPhone and Mac, Segoe UI on Windows), so nothing has to download and pages load fast.
  - **Inspiration:** apple.com, with lots of white space, big confident headlines, short text blocks and simple navigation.
  - **Feel (confirmed by the owner):** clean and professional to a hiring manager.
- **Every piece is published elsewhere.** Each article page has:
  - the context the owner provides, in their words
  - the opening paragraph or two, under the label **"Article extract"**, copied exactly
  - a **"Read the published version"** link
- **Start small:** a simple version with just **two articles**, shown as a **local preview** before going further.

**Note:** one page per article also means Vercel's free analytics can show interest in each piece (see below).

## How we'll track content performance (the learning goal)
- **Tool:** Vercel Web Analytics, which is built into Vercel and needs no separate account.
- **Free (Hobby) plan limits, checked Dec 2026:**
  - 50,000 events per month
  - only **1 month** of history is kept
  - **no custom events**, so clicks on outside links can't be tracked, only page views
  - Pro adds custom events and 12 months of history.
- **What it will show:** which pages people view, where visitors came from (e.g. LinkedIn, Google, an email), and their countries and devices.
- **What it will answer:**
  - Which pieces do hiring managers open most?
  - Which channels bring visitors (e.g. a LinkedIn post or a job application)?
  - Do visitors reach the Contact page?
- **Because history only lasts a month:** once a month, copy the key numbers into a simple tracking spreadsheet so trends aren't lost.

## Phases (one at a time, with a check-in after each)
1. **Interview and plan.** Done: the owner's plan is above. Their goal is still unconfirmed.
1b. **Design questions.** Done (see Design above).
1c. **Two articles' content.** Done. Copied exactly as given; no publication or date fields because the owner didn't provide them.
4a. **Simple version built** (two articles, all 7 page types). ← *current phase:* local preview on the owner's computer, then their feedback.
   - Placeholders still to fill: name, home intro, About text, contact details, Articles page intro. Privacy page is a DRAFT.
   - Zero JavaScript is sent to visitors. Colour contrast was checked, and nothing overflows on a 390px-wide phone screen.
2. **Set up tools.** Check that Node.js and Git work (both installed Dec 2026, not yet tested), then create free GitHub and Vercel accounts. The owner creates the accounts themselves.
3. **Gather content.** The owner supplies their text, pieces and links; nothing gets invented.
4. **Build locally.** Make the site on the owner's computer only, nothing public.
5. **Review.** The owner checks every page and wording.
6. **Publish.** Deploy to Vercel *only after explicit approval*.
7. **Turn on analytics.** Only after approval, then a walkthrough of how to read the dashboard.
8. **Monthly review.** Learn to read the numbers and log them.

## Hosting decisions
- **GitHub repository:** private (owner's choice). The owner creates their own GitHub account and repository.
- **GitHub repository:** https://github.com/LewisPiastriNorris/portfolio-site (private). Files pushed Dec 18, 2026.
- **Going live (owner's decision, Dec 18, 2026):** publish on Vercel now, with placeholders still showing, so the owner can update the live site as they go. Every push to `main` on GitHub updates the live site automatically.
- **Analytics:** not turned on yet. Ask first, and update the Privacy page before or at the same time.

## How the project is organised (plain English)
- `src/content/articles/`: one Markdown file per article. Add an article by copying an existing file and changing it.
- `src/pages/`: one file per page (home, about, articles, contact, privacy, and the article page template).
- `src/layouts/Base.astro`: the header, menu and footer shared by every page. The site name is set here.
- `src/styles/global.css`: colours, fonts and spacing.
- Preview on your computer: run `npm install` once, then `npm run dev`, and open http://localhost:4321.
