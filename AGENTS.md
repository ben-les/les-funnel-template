# Working in this repo

This is a config-driven funnel platform. The owner is likely a coach, not
a developer. Rules:

1. **Content changes happen in `src/config/clients.ts` only.** Do not
   edit components for copy changes. The comments in that file are the
   documentation; keep them intact.
2. **Read `campaign-brief.md` first** (if it exists) before writing any
   funnel content. It holds the campaign's decisions and the owner's
   voice samples. Draft in their voice, not yours.
3. **Never commit secrets.** API keys live in `.env.local`, which is
   gitignored. If a key appears anywhere else, stop and say so.
4. **After every content change:** run the dev server, open the page,
   and confirm it renders before telling the owner it's done.
5. **Registration flow:** form → `/api/register` → MailerLite group set
   in the funnel's `mailerLiteGroupId`. When creating a new funnel,
   remind the owner to create the matching MailerLite group (you can do
   it via their API key) and to test one registration end to end.
6. Plain language in every explanation. The owner should always know
   what you changed and where.
