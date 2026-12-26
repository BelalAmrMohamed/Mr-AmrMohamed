# Project Issues and Follow-up Work

## What is this file
`docs/issues.md` is were I draft my notes/ideas on updated that I'm currently doing, or things I found while testing the pages. These are mostly either fixes or new features ideas. These are drafts that changes constantly, not actual plans that are ready to be implemented. 

Issues in here have to be studies and tested well, then turned into a plan, before actually implementing it.

## Patches

## New Features

### Notify me when a student submits (not done yet)
Send a message (email or Telegram) when a student submits a test, with the name, the test and the score.
- Send it from `server/quiz/submit.js` after the attempt is saved. A failed message must never fail the submission.
- Needs a sending service and its key in Vercel (for Telegram: a bot token and chat id).

### Waiting for Mr. Amr
- Add real testimonials (with permission) to `testimonials` in `data/content.js`.
- Bing: in Bing Webmaster Tools, choose "Import from Google Search Console", then submit `/sitemap.xml`.
- Google Search Console: confirm the property is verified and submit `/sitemap.xml`.
