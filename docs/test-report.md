# Test report

Written by: Milan (research and testing), with Gust (Team 22)

What we learned by watching a person use our site. It is read by whoever decides whether the site can go live, and later by whoever improves it.

The report grows in two rounds. In the first round, one person did our primary task, and we fixed the most important problem we saw. In the second round, a person does the same task again after our change, and we write the release check.

## What was tested, and how

- **Task:** "Try to book a time slot for a pick-up order. Use made-up details."
- **Who took part:** a friend from outside our team, who knew what the site was about but had not used it before.
- **Success:** she books a pick-up time on her own, without help, and sees the confirmation "Booking saved".
- **Version of the site:** the live site, https://de-gouden-puntzak.vercel.app, before pull request #12.
- **Device and browser:** her own phone and its browser.
- **Place:** her home.
- **Date of the test:** 13 December 2026

## What we saw

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | She looked at the pictures and stopped booking for a moment before she went on. | The pictures still showed the starter's bicycle tools, so they did not match the chip shop on her screen and made her doubt whether she was in the right place. | Whether other people would react the same way; we watched one person. |

## What we changed, and the retest

- **Finding:** 1
- **Fixed or not fixed:** Fixed. The pictures are on the first page every customer sees, so they confuse everyone who wants to book, and the fix is small.
- **What we changed:** The home page and the pick-up pages now show our own photos of the chip shop (`frituur-home` and `frituur-pickup` in the media library), each with alt text that says what is in the picture, instead of the bicycle tools.
- **Pull request:** #12

**Retest:** planned before the final hand-in: a second person outside our team does the same task on the live site after pull request #12.

## The release check

- **Device and browser:** Not run yet: the release check comes before the final team hand-in.
- **What we found with the keyboard only, and at phone width:** Not run yet: the release check comes before the final team hand-in.
- **Our decision:** Not run yet: the release check comes before the final team hand-in.

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| Our second task, finding the vegetarian snacks in a category | The menu's filter is not built yet, so we do not know whether customers find the vegetarian snacks |
| A screen reader on a phone | A customer who relies on one may not hear that a pick-up time is full |
| A laptop, and the keyboard only | We watched one person on a phone; a customer on a laptop or with the keyboard only may get stuck at a point we did not see |
