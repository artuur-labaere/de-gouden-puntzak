# Design rationale

Written by: Milan (design and accessibility), with Gust (the booking form), Artuur and Matteo (Team 22)

Why our site looks and behaves the way it does. It is read by whoever changes the design later, so they know what each choice protects.

## Sketches

- **Our sketches:**
  - ![Home page sketched at phone width](sketch-home-phone.jpg)
  - ![Pick-up point page sketched at laptop width](sketch-pickup-laptop.jpg)
- **About these sketches:** they are wireframes of the layout we chose, drawn with Claude's help from our pages; we did not keep paper sketches of our first ideas.
- **What we changed between them:** We started from the starter's layout and changed what a chip shop customer needs. On the phone everything is one column, in the order a customer acts: the "Pick-up" button first, then the photo, then the pick-up point with "Book a time slot". On the laptop the pick-up point's page gets two columns: the booking form on the left, with every pick-up time and its places left right above the fields, and the facts (when, seats, place) in a narrow box on the right, so the customer sees the places left and the form at once. Compared with the starter, the accent became gold instead of mint, and the photos show the chip shop instead of bicycle tools.

## Palette and type

All colours are set once, as custom properties, in `src/app/(site)/globals.css`.

| Colour (its name and value) | What it is used for |
| --- | --- |
| `--color-ink` `#001c54` (navy) | All running text, headings, frames and the dark buttons |
| `--color-ink-soft` `#46597a` (soft navy) | Secondary text, such as "(optional)" and the places left |
| `--color-canvas` `#ffffff` (white) | The page background, and the text on dark buttons |
| `--color-link` `#0d51d7` (blue) | Links and the keyboard focus ring |
| `--color-brand` = `--color-yellow` `#ffcf11` (gold) | Our signature colour: the solid offset behind buttons and framed boxes, behind the hamburger mark, and behind the framed current menu item. Never used for text |
| `--color-purple` `#705bfe` | The solid offset behind the photo on the home page |
| `--color-yellow-wash` `#fff9df` (light gold) | The background of the home page's hero and of the page titles |
| `--color-coral` `#ff6868` and `--color-coral-wash` `#fff0f0` | The offset of the booking boxes, and the background of error messages |
| `--color-mint-wash` `#e4fbf8` | The background of a chosen time slot and of the "Saved" message |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| Ink `#001c54` | Canvas `#ffffff` | 16.23:1 | WebAIM Contrast Checker |
| Ink-soft `#46597a` | Canvas `#ffffff` | 7.07:1 | WebAIM Contrast Checker |
| Link `#0d51d7` | Canvas `#ffffff` | 6.61:1 | WebAIM Contrast Checker |
| Canvas `#ffffff` | Ink `#001c54` (dark buttons) | 16.23:1 | WebAIM Contrast Checker |
| Ink `#001c54` | Yellow-wash `#fff9df` (hero, page titles) | 15.35:1 | WebAIM Contrast Checker |
| Ink-soft `#46597a` | Yellow-wash `#fff9df` | 6.69:1 | WebAIM Contrast Checker |
| Ink `#001c54` | Mint-wash `#e4fbf8` (chosen slot, "Saved") | 15.03:1 | WebAIM Contrast Checker |
| Ink `#001c54` | Coral-wash `#fff0f0` (error messages) | 14.66:1 | WebAIM Contrast Checker |

- **Our fonts and sizes:** Fredoka (SIL Open Font Licence) for headings, and Hanken Grotesk (SIL Open Font Licence) for running text. Both are loaded with next/font and served from our own site. Body text is 1.0625 rem (17 px) with a line height of 1.65; headings are bold and grow with the window, up to 4.5 rem on the home page. Lines of text stay below about 68 characters.
- **Why these colours and fonts fit our users:** Gold is the colour of fresh chips and of our name, De Gouden Puntzak, so it marks what belongs to us without being used for text, where it would be too light to read. All text stays dark navy on light backgrounds, so the menu and the times stay easy to read on a phone outside or in a busy shop. Fredoka's round letters feel friendly and informal, like the letters on a chip shop's board, and stay readable at a glance; for longer text we keep Hanken Grotesk, which is calmer to read.

## Layout at phone and laptop width

Our home page on the live site, at both widths (screenshots of 14 December 2026):

- ![Home page at phone width, 390 px](screenshot-home-phone.png)
- ![Home page at laptop width, 1100 px](screenshot-home-laptop.png)

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home | The menu wraps to two lines under the name. One column, in the order a customer acts: the hero with the "Pick-up" button and the photo of the fries, then "How it works" with its three numbered steps under each other, then "From our menu" with three snacks and "See the whole menu", then the pick-up box and the price rule | The menu sits on one line next to the name. The hero is two columns: text and "Pick-up" button on the left, the photo on the right. "How it works" shows its three steps next to each other, "From our menu" its three snacks next to each other, and the pick-up box (wide, left) sits next to the price rule (narrow, right) |
| Pick-up point (`/pickup/<slug>`) | One column: the title and photo, the facts box (when, seats, place), "About pick-up", then "Book a time slot" with the times as full-width buttons and the form under them | Two columns: the booking form on the left, the facts box (when, seats, place) fixed in a narrow column of 22 rem on the right |
| Confirmation (`/pickup/<slug>/booked`) | One column: "Booking saved", the message, the box "Your booking", then the buttons under each other when there is no room | The same order, with the buttons "Back to pick-up" and "Home" next to each other |

## The principles we applied

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status (Nielsen's first heuristic) | Each pick-up time says how many places are left ("6 places left", "1 place left", "Full"); while a booking is sent, the button says "Saving your booking…" | The pick-up point's page, under "Choose a time"; the button "Book this slot" |
| Error prevention (Nielsen) | A full pick-up time cannot be chosen, so the most common mistake, booking a full time, cannot be made; "How many people" only accepts a whole number from 1 to 40 | The pick-up point's page, the booking form |
| Fitts's Law | On a phone each pick-up time is a large button across the full width, and "Book this slot" is a large button, so they are easy to tap with a thumb | The pick-up point's page at phone width |
| Signifiers | A time with places left looks like a button; a full time has a dashed frame and the word "Full", so colour is never the only signal; required fields say "(required)" in words | The pick-up point's page, the booking form |
| Match between the system and the real world (Nielsen) | We use the words of a chip shop: "Pick-up", "Pick-up point", "Back to pick-up", instead of the starter's "clinic" and "slot" | The menu, the pick-up pages and the confirmation page |

## Forms and feedback

**Form:** The booking form ("Book a time slot"), on the pick-up point's page (`/pickup/<slug>`)

| State | What the user sees |
| --- | --- |
| Empty | Under "Choose a time", every coming pick-up time with its places left; a full one says "Full". Then "Your name" (required), "Your e-mail address" (required), "How many people" (optional) and "Note" (optional, for example a sauce or an allergy, at most 500 characters). Each field has a visible label, and the notice "This is a practice project: use made-up details; no one will contact you." |
| Pending | The button says "Saving your booking…" and cannot be pressed a second time until the answer is back |
| Invalid | A box at the top says what went wrong and gets the keyboard focus; under each wrong field a message says what to fix, for example "Enter your name.", "Enter your e-mail address in the right form, like name@example.com." or "Enter a whole number from 1 to 40, or leave it empty." What the user typed stays |
| Full | The time filled up while the user was typing: the message says "This slot is full. Choose another time.", the list now shows that time as "Full", and the name, e-mail address and note stay. A time that has already started says "This time has already started. Choose a later time." |
| Failed | The message says "Your booking was not saved. Please try again." and everything the user typed stays. If no answer comes back at all, the form says it cannot tell whether the booking was saved, and that sending it again will not book twice |
| Repeated | The same form sent twice, by a double click or a retry, saves one booking. A form that already saved a booking says "This form already saved a booking. Reload the page to make another booking." |
| Saved | The page "Booking saved": "Your booking is saved. This is a practice project: use made-up details; no one will contact you.", with the pick-up point, the time and the place under "Your booking" |

## What makes it our own

- **What differs from the starter:** Beyond the colours (gold instead of mint for the signature offset, the hero and the page titles, pull request #18): our own heading font, Fredoka, round and friendly like the letters on a chip shop's board, instead of the starter's Hanken Grotesk; our own photos of the chip shop with their alt text instead of the bicycle tools (pull request #12); a hamburger mark in the header instead of the starter's bicycle, because it says "snack bar" at a glance (pull request #18); our own pages for the menu, each snack and each allergen (pull request #17); and our own words everywhere the customer reads them: "Pick-up", "Pick-up point", "How many people", "Back to pick-up", and a menu with "Snacks", "Sauces" and "Drinks". The addresses are our own too: `/pickup` instead of `/clinics`.up", and a menu with "Snacks", "Sauces" and "Drinks". The addresses are our own too: `/pickup` instead of `/clinics`.
- **What we kept from the starter, and why it fits our users:** The booking form and its states, because most of our customers reserve on a phone while they are on their way, and the form already works well with the keyboard, at phone width and when the connection drops. The navy text on light backgrounds, and Hanken Grotesk for running text, because their contrast is far above 4.5:1 and they stay readable in a busy, bright shop.
