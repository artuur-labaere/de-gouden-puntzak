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

Written by: Matteo

- **Device and browser:** Smartphone, Google Chrome, connected to the home Wi-Fi network. The website was tested at a viewport width of 390 px. 

- **What we found with the keyboard only, and at phone width:** Both tasks were checked using only the keyboard. The booking task could be completed successfully. The vegetarian snack task could not be completed because the category filter was not yet implemented. At 390 px, the booking pages remained usable and the main content fitted on the screen. No major layout problems were noticed.
- **Our decision:** Release with a follow-up: implement and test the vegetarian snack category filter. Screen-reader accessibility and other devices were not tested.

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| No additional tests remain within the scope of our current test plan. | Further testing may still reveal issues on devices, browsers or under circumstances that were not included in our tests. |
