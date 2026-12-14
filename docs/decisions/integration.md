# Decision: an integration

Whether the site connects to another service, and to which. Its reader comes later, with one
question: can I change this, and what happens if I do?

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

**Guidance.** Write in one sentence what had to be decided. Add the need of your users behind it,
or the requirement it serves, and what forces a choice now.

**Example:** Do we show a map of the way to the library, and from which service? Users who reserve
a seat need to find the building (requirement R4).

</td></tr></table>

- **The question:** Do we show a map of the way to Frituur De Gouden Puntzak on the contact page,
  and from which service?
- **The need or requirement behind it:** A customer who reserves a pick-up time must find the
  counter at that time (task 1), and the final hand-in asks for one integration.

## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. No integration at all is an option too: it is the first row here. Choose your
integration from the course's suggested list (Integration Patterns: APIs and Webhooks, Your
integration project's candidates):
- a chat window (tawk.to);
- an e-mail service for confirmations (Resend);
- a booking calendar (Cal.com);
- a newsletter sign-up;
- a map (OpenStreetMap).

None of these has been tried with this starter, so check the one you choose yourself. The brief rules
out payments, so the list has no payment provider. Add a row for each further option.

**Example:** No integration: the address as text on the "Visit us" page. It costs nothing and sends
no data to anyone, but a user must look up the way in another app.

</td></tr></table>

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No integration | The address as text on the contact page. | Nothing, and no data leaves the site, but a customer must look up the way in another app. |
| A map from OpenStreetMap | A map with a marker on the chip shop on the contact page, and a link that opens the map on its own page. | No account and no key; each user's internet address reaches openstreetmap.org when the map loads. |
| A map from Google Maps | A familiar map with directions. | Its embed sends data to Google and can set cookies, so it may need a cookie banner; some uses need an API key. |
| An e-mail confirmation (Resend) | An e-mail with the pick-up time after each reservation. | An account, a key kept as a secret in Vercel, and code in the booking task; our orders use made-up e-mail addresses, so no one would receive it. |

## The decision

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the option you chose as one sentence. Once it is installed, add what you
installed, where its settings are, and how you checked that it does what you expected: the grading
list asks for it. Until then, write "Not installed yet" on those lines. In a team, name who took part
in the decision. Working alone, delete that line.

**Example:** We chose a map from OpenStreetMap on the "Visit us" page. Its code is in the page's
file, with the library's place in it. We opened the page on the live site, on a phone and on a
laptop: the map shows the marker on the library.

</td></tr></table>

- **We chose:** A map from OpenStreetMap on the contact page.
- **What we installed, and where its settings are:** OpenStreetMap's own embed, an `iframe` with a
  link under it, in `src/app/(site)/contact/page.tsx`. Its settings are the `bbox` and `marker`
  numbers in the `iframe`'s address and in the link: they put the marker on the Grote Markt in
  Kortrijk.
- **How we checked that it does what we expected:** We opened `/contact` on the Vercel preview of
  the pull request and on the live site, on a laptop and in a window 390 px wide: the map shows the
  marker in the right place, and the link under it opens the same place on openstreetmap.org.
- **Who took part in the decision:** Artuur, with Matteo, Gust and Milan.

## Why

<table width="100%"><tr></tr><tr><td>

**Guidance.** Give each reason with its evidence: what you checked before you decided. Then say what
that evidence cannot tell you. Two or three reasons are enough.

**Example:** The map needs no account and no key: we read OpenStreetMap's page on embedding a map.
The events coordinator told us that people phone the library to ask the way. Her answer cannot tell
us how many users would look at a map.

</td></tr></table>

- **Why we chose it:** The map needs no account and no key: we made it with **Share**, then
  **HTML** on openstreetmap.org and read OpenStreetMap's tile usage policy, which allows this light
  use. It is free and sends less data to a third party than Google Maps. The starter's recipe R11
  shows how to add it.
- **What this evidence cannot tell us:** It cannot tell us how many customers look at the map, or
  whether they find the counter more easily with it; the chip shop is made up, so the marker shows
  a real square, not a real chip shop.

## Consequences

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write what you accepted with the choice, both the good and the bad. One line for each
point below is enough.

**Example:** OpenStreetMap receives each user's internet address when the map loads, and our
privacy page says so. When the service is down, the page still shows the address as text.

</td></tr></table>

- **The accounts it needs, and its cost in money and in time:** No account and no money; about half
  an hour to add it and check it.
- **Who maintains it:** Artuur, who added it; the owner of the chip shop tells the team when the
  shop moves.
- **What we give up:** No directions or travel times, only a map with a marker; the map's look is
  OpenStreetMap's, not ours.
- **How we could leave the service later:** Remove the `iframe` and the link from
  `src/app/(site)/contact/page.tsx` in a pull request, and the sentence about the map from the
  privacy page.
- **The personal data that leaves our site, and whether it needs a cookie banner:** Each user's
  internet address and browser details reach openstreetmap.org when the map loads, and our privacy
  page says so; we set no tracking cookies ourselves, so we show no cookie banner.
- **What happens to our site when the service is down:** The map's frame stays empty, but the
  contact page still shows the address and the e-mail address as text.

## Facts read on

<table width="100%"><tr></tr><tr><td>

**Guidance.** List each provider's page you read, with its link and the date you read it. Plans and
limits change, so the date tells the next reader how old the facts are. Add a row for each page.

**Example:** OpenStreetMap's page on embedding a map, with its link, read on 20 April 2026.

</td></tr></table>

| Page | Its link | Read on |
| --- | --- | --- |
| OpenStreetMap: the map, with Share, then HTML | https://www.openstreetmap.org/ | 14 December 2026 |
| OpenStreetMap Foundation: tile usage policy | https://operations.osmfoundation.org/policies/tiles/ | 14 December 2026 |
| OpenStreetMap Foundation: privacy policy | https://osmfoundation.org/wiki/Privacy_Policy | 14 December 2026 |
| Google Maps Embed API: get started | https://developers.google.com/maps/documentation/embed/get-started | 14 December 2026 |

## Review when

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name the event that should make someone look at this decision again. One line is
enough.

**Example:** We review it when the library moves, or when the map stops loading on the live site.

</td></tr></table>

We review it when the chip shop moves, when the map stops loading on the live site, or when customers ask for directions or travel times.
