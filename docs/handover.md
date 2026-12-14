# Hand-over

Written by: Artuur (owner), with Matteo, Gust and Milan (Team 22)

Everything the next owner of this site needs. Never write a
password, a secret or a connection string in this file.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

## Who owns what

<table width="100%"><tr></tr><tr><td>

**Guidance.** Start with where everything is. Then fill in the first table: for each service, the
name of the account that owns it. Secrets stay in Vercel's settings and in `.env.local` on your own
computer; this file says who holds them.

**Example:** GitHub: the account `millbrook-events`, which belongs to one team member. Gap: the
repository must be transferred to the library before that member leaves.

</td></tr></table>

- **Live site:** https://de-gouden-puntzak.vercel.app
- **Repository:** https://github.com/artuur-labaere/de-gouden-puntzak
- **Admin screen:** https://de-gouden-puntzak.vercel.app/admin

| Service | What it holds | Owner (account name, not the password) |
| --- | --- | --- |
| GitHub | the code | The account `artuur-labaere`, which belongs to one team member (Artuur). Gap: the repository must be transferred to the chip shop before Artuur leaves. |
| Vercel | the live site and its settings | Artuur's Vercel account, which also holds the secrets `PAYLOAD_SECRET`, `FIRST_ADMIN_EMAIL` and `FIRST_ADMIN_PASSWORD` in the project's Environment Variables. Gap: no second person can log in. |
| Neon | the database | Artuur's Neon account, created through Vercel's Storage tab; its API key for the preview clean-up is a secret in GitHub (`NEON_API_KEY`). |
| Vercel Blob | the images | Artuur's Vercel account, through the project's Storage tab (`BLOB_READ_WRITE_TOKEN` in Vercel's settings). |

<table width="100%"><tr></tr><tr><td>

**Guidance.** The second table has one row for each of the six responsibilities. Keep the six names
in the first column as they are:
- **Content:** the pages and the records stay right.
- **Access:** someone decides who gets an account, and removes an account that is no longer needed.
- **Updates:** someone applies security fixes to the software the site is built from.
- **Monitoring:** someone notices when the site or a form stops working.
- **Backup and restore:** a copy of the database exists, and someone has tried to put it back.
- **Ownership:** the accounts that hold the code, the live site and the database belong to the
  organisation.

In each row, write the owner as a role, who can log in to do it, and the date it was last tested, or
"never". When nobody owns it yet, write "No role yet" and name the gap. "A copy of the database
exists" is done. "The copy was restored on test data on 3 May 2026" is tested.

**Example of the row Content:** owner: the events coordinator. Who can log in: the coordinator and
one librarian, as editors in `/admin`. Last tested: 12 May 2026, when the coordinator added an event
without help.

</td></tr></table>

| Responsibility | Owner (a role) | Who can log in | Last tested |
| --- | --- | --- | --- |
| Content |Content model and data | Content model and data, Informational task and Transactional task, as editors in /admin| 14 December 2026 |
| Access | Releases and repository | Releases and repository, Content model and data as admin in /admin under Users | 14 December 2026 |
| Updates | Releases and repository | Releases and repository, Content model and dataon GitHub and Vercel | 14 December 2026 |
| Monitoring | Research and testing | Research and testing, Content model and dataon the live site; Releases and repository, on Vercel and GitHub | 14 December 2026 |
| Backup and restore | Content model and data |Releases and repository, Content model and data on Neon through Vercel | 14 December 2026 |
| Ownership | Releases and repository | Releases and repository, Content model and data | 14 December 2026 |

<table width="100%"><tr></tr><tr><td>

**Guidance.** One line for each of the three points below is enough.

**Example:** The events coordinator and one librarian add and change events and speakers in
`/admin`. The coordinator makes the account of a new editor. A new field or a new page needs a
developer.

</td></tr></table>

- **Who edits which content in `/admin`:** The members of the team
- **How a new editor gets an account:** The admin (Artuur) makes it in `/admin`, under
  Users, then Create New, and gives the new editor the first password in person, never by e-mail.
- **What needs a developer:** A new field, a new collection or a change to the order form, because
  each needs code, a migration and a pull request.

## Left out, and in which order

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write a numbered list of everything that is not built: your ideas, the findings in
`docs/test-report.md` that are still open, and the requirements that still say "not yet" in
`docs/requirements.md`. Put first what users and the organisation lose most without, and add a line
for each item. Under the list, say what does not work yet, was never tested or could break, and what
to do about it.

**Example:** 1. A waiting list for full events: today a user who meets a full event cannot hear that
a seat came free. Not tested: nobody has tried the reservation form with a screen reader on a phone.
Test it before the library announces the site.

</td></tr></table>


1. Online payment: customers pay at the counter; left out because the project takes no payments.
2. Delivery to the customer's home: the chip shop has no driver, and the need is to skip the queue.


- **What does not work yet, or could break:** the order form was
  never tried with a screen reader on a phone; the database restore was never tried.
- **What to do about it:**  Try one order with a screen reader on a phone,
  and restore the database once on test data.

## How you will know it works

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write two or three measures, one list item each. Each measure says what is counted,
where it is read, and the number that would make the owner act. Write that number in figures.

**Example:** Seats reserved per event, read in `/admin` every week. With 0 reservations 3 days
before an event, do the reservation task yourself on the live site.

</td></tr></table>

- Orders per pick-up time, read in `/admin` under Bookings before each Friday evening. With 0 orders
  for a whole Friday, do the reservation task yourself on the live site.
- Visits to the confirmation page compared with visits to the pick-up page, read in Vercel's
  Analytics tab every week. When fewer than 1 in 5 visitors of the pick-up page reach the
  confirmation, watch a customer do the task and look for what stops them.

How to run, change and deploy the site safely:

<table width="100%"><tr></tr><tr><td>

**Guidance.** The lines below hold the starter's own rules and the course's default steps. Keep the
two steps "How a change goes live" and "How we go back", or change them to your own steps: who
merges, the checks that must pass, and how you go back to the version before. Vercel's **Instant
Rollback** runs no build, so go back with **Revert**.

**Example of a step of your own:** A change to the reservation form is merged only after a second
member has tried it on the preview.

</td></tr></table>

- On your own computer: `docs/guides/local-setup.md`.
- Run 'npm' : Only the content-model pair creates migrations.
- A change reaches the live site through `main`, check that the build log shows `MIGRATIONS: verified committed migrations`.
- **How a change goes live:** A change to the code goes live through a branch and a pull request
  with its preview and its AI note. Its author waits for the starter's checks, reads what they say,
  and merges it into `main`.
- **How we go back:** To go back to the version before, use **Revert** on the merged pull request on
  GitHub. It opens a new pull request that undoes the change: merge it like any other, so that its
  build runs. 
