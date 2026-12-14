# Decision: analytics

Whether the site measures how it is used, and with which tool. Its reader comes later, with one
question: can I change this, and what happens if I do? The starter's
analytics are off until `NEXT_PUBLIC_ANALYTICS` names a tool; see `src/lib/analytics.ts`.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

## The question

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write in one sentence what had to be decided. Add the need or the requirement behind
it, and what you want the numbers to tell you.

**Example:** Do we measure how the site is used, and with which tool? The library wants to know how
many people who open an event's page go on to reserve a seat (requirement R1).

</td></tr></table>

- **The question:** Do we measure how Frituur De Gouden Puntzak's site is used, and with which tool?
- **The need or requirement behind it:** The owner wants to know how many people who open the
  pick-up page go on to reserve a pick-up time (task 1, requirement R1), and which pages customers
  open on their phone (R11, R14).

## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. One of them is the simplest thing, which is the first row here. The other usual options
for analytics are Vercel Web Analytics, which the starter can switch on, and Matomo, only if someone
already hosts it for you. Add a row for each further option.

**Example:** No analytics: it costs nothing and collects nothing, but we cannot see whether anyone
opens an event's page.

</td></tr></table>

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No analytics | Nothing is collected, so there is nothing to explain on the privacy page and nothing to maintain. | We cannot see whether anyone opens the pick-up page or reaches the confirmation. |
| Vercel Web Analytics | Page views per page, per country and per device, in the Vercel project we already use; the starter already holds its code. | Free on our Vercel plan, two switches to turn on; on the free plan we see page views only, no custom events. |
| Matomo | Detailed statistics, with events and funnels, on a server we would control. | Nobody hosts it for us: we would need a server, an account and time to install and maintain it. |

## The decision

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the option you chose as one sentence. Once it is installed, add what you
installed, where its settings are, and how you checked that it does what you expected: the grading
list asks for it. Until then, write "Not installed yet" on those lines. In a team, name who took part
in the decision. Working alone, delete that line.

**Example:** We chose Vercel Web Analytics. It is switched on with `NEXT_PUBLIC_ANALYTICS=vercel` in
Vercel's settings and with **Enable** on the project's Analytics tab. We opened the live site with
the browser's Network tab open, and saw the request named `view` that records a page view.

</td></tr></table>

- **We chose:** Vercel Web Analytics.
- **What we installed, and where its settings are:** The line `NEXT_PUBLIC_ANALYTICS=vercel` in the
  file `.env.production` in the root of the repository (pull request #16), and **Enable** on the
  Analytics tab of the Vercel project `de-gouden-puntzak`. The code that loads it is in
  `src/app/(site)/layout.tsx`.
- **How we checked that it does what we expected:** We opened `https://de-gouden-puntzak.vercel.app`
  in a browser without an ad blocker, with the Network tab of the developer tools open, reloaded
  the page and saw a request for `script.js` and then a request named `view`. Then we did task 1
  once, reserving a pick-up time, and saw the visits to the home page, the pick-up page and the
  confirmation page arrive on the Analytics tab in Vercel.
- **Who took part in the decision:** Artuur (owner of the Vercel project), with Matteo, Gust and
  Milan.

## Why

<table width="100%"><tr></tr><tr><td>

**Guidance.** Give each reason with its evidence: what you checked before you decided. Then say what
that evidence cannot tell you. Two or three reasons are enough.

**Example:** It needs no second account, because the site already runs on Vercel. We read Vercel's
pricing page: the free plan includes page views. That page cannot tell us whether page views alone
will answer our question.

</td></tr></table>

- **Why we chose it:** It needs no second account and no server, because the site already runs on
  Vercel and the starter already holds the code (we read `src/lib/analytics.ts` and
  `src/app/(site)/layout.tsx`). Vercel's documentation says Web Analytics uses no cookies, so it
  adds no cookie banner to our site. Page views are enough to compare the visits to the pick-up page
  with the visits to the confirmation page.
- **What this evidence cannot tell us:** Page views do not tell us why a customer leaves the
  pick-up page without reserving, or whether the order was the one they wanted; only watching a
  person do the task (our test report) can tell us that.

## Consequences

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write what you accepted with the choice, both the good and the bad. One line for each
point below is enough.

**Example:** On the free plan we see page views only, so we cannot count saved reservations. To
leave the tool, we remove the setting and switch Analytics off in Vercel.

</td></tr></table>

- **Its cost in money and in time:** No money on our current Vercel plan; about half an hour to
  switch it on and check it.
- **Who maintains it:** The owner of the Vercel project (Artuur).
- **What we give up:** On the free plan we see page views only, without custom events, so we count
  reservations by the visits to the confirmation page, not by the saved orders themselves; visitors
  with an ad blocker are not counted.
- **How we could leave the tool later:** Remove the line from `.env.production` in a pull request,
  and choose **Disable** on the Analytics tab in Vercel.
- **The data it collects about our users, and whether it needs a cookie banner:** Which pages are
  visited, from which country, on which kind of device and browser, without cookies and without
  names or e-mail addresses; it needs no cookie banner.

## Facts read on

<table width="100%"><tr></tr><tr><td>

**Guidance.** List each provider's page you read, with its link and the date you read it. Plans and
limits change, so the date tells the next reader how old the facts are. Add a row for each page.

**Example:** Vercel's pricing page for Web Analytics, with its link, read on 20 April 2026.

</td></tr></table>

| Page | Its link | Read on |
| --- | --- | --- |
| Vercel Web Analytics: overview | https://vercel.com/docs/analytics | 14 December 2026 |
| Vercel Web Analytics: limits and pricing | https://vercel.com/docs/analytics/limits-and-pricing | 14 December 2026 |
| Vercel Web Analytics: privacy and compliance | https://vercel.com/docs/analytics/privacy-policy | 14 December 2026 |
| Matomo: requirements to host it yourself | https://matomo.org/faq/on-premise/matomo-requirements/ | 14 December 2026 |

## Review when

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name the event that should make someone look at this decision again. One line is
enough.

**Example:** We review it when the library asks how many reservations come from each event's page,
because the free plan cannot answer that.

</td></tr></table>

We review it when the owner wants to know which snacks are ordered most, or how many orders each pick-up time gets, because page views on the free plan cannot answer that.
