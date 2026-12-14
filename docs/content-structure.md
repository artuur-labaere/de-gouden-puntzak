For teams; a learner working alone can delete this file.

# Content and structure

Written by: Artuur (content model and data), with Matteo, Gust and Milan (Team 22)

What content your site holds and how it is organised. It is read by everyone who adds a page or a
field, so the site keeps one structure.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

The collection your transactional task saves into is also named in `src/course-check.config.ts`,
with the text field that names a record: the course's checks read them there. Fill it in when your
own task replaces the booking example.

## Content inventory

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per piece of content the site needs, and add a row for each further
piece. Start with the content each user task needs. The columns:
- **Content:** the piece of content, with anything you do not know about it yet.
- **User question:** what the user needs to decide or do.
- **Source:** the evidence you can check the content against.
- **Kept up to date by:** the role you propose for it.
- **Pages:** the pages that show it.
- **Status:** to write, written or checked.

**Example:** Event dates, times and seats. User question: when is it, and is there room? Source: the
library's events calendar. Kept up to date by: the events coordinator, in `/admin`. Pages: the events
list and each event's page. Status: checked.

</td></tr></table>

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Pick-up day and hours (Friday 15:00 to 21:00), and where the counter is | When and where can I pick up my order? | The opening hours the owner gave the team (made up: Frituur De Gouden Puntzak does not exist) | The owner, in `/admin` under Pick-up points | Home, Pick-up, the pick-up point's page | written |
| Pick-up times and the places left in each | Is there still room at the time I want? | The kitchen's capacity: we assume 6 orders per quarter of an hour; to confirm with a real chip shop owner before Hand-in 2 | The owner, in `/admin` under Time Slots | The pick-up point's page | written |
| The order form: name, e-mail address, how many people, note | What do I have to fill in to reserve? | The fields of the booking form (`src/components/site/BookingForm.tsx`) | The transactional task pair (Gust and Milan) | The pick-up point's page | checked |
| The confirmation text: that the order is saved, and that this is a practice project with made-up data | Is my order really saved? | The confirmation page after a test booking on the live site | The transactional task pair (Gust and Milan) | The confirmation page | checked |
| Snacks: name, description, price, category (Chips, Snacks, Sauces, Drinks) | What can I order, and what does it cost? | The owner's menu and price list (made up) | The owner, in `/admin` under Snacks | Menu, each snack's page | to write |
| Whether a snack is vegetarian | What can I eat if I do not eat meat or fish? | The owner's recipes and the supplier's product sheets (made up) | The owner, in `/admin` under Snacks; a staff member checks it | Menu, each snack's page | to write |
| The allergens of each snack, and for each allergen the snacks that contain it | Is there anything in this snack I must not eat? | The supplier's product sheets; in Belgium a snack bar must tell customers which allergens its food contains. The data on this site is test data, not real medical advice | The owner, in `/admin` under Snacks and Allergens; a staff member checks it after every change to a recipe or supplier | Each snack's page, each allergen's page | to write |
| The chip shop's address and e-mail address | How do I reach the chip shop? | The Site facts in `/admin` (made up: the address ends in `.example`) | The owner, in `/admin` under Site facts | Contact, footer | written |
| Privacy text: what an order stores (name, e-mail address, pick-up time, how many people, note) and who can see it | What happens to my details? | The fields of the booking form and the `bookings` collection | The transactional task pair writes it; the owner checks it | Privacy | written |
| About text: who runs the chip shop and what the site is for | Who are you, and why should I order ahead? | The project brief (`docs/brief.md`) | Artuur (content model and data) | About, Home | written |
| Opening hours: the days and hours the chip shop is open | When can I come by? | The opening hours the owner gave the team (made up) | The owner, in `/admin` under Pages | Opening hours | written |

## Content model

<table width="100%"><tr></tr><tr><td>

**Guidance.** Draw the model before you build it. Then write here:
- each collection with its fields. Your model has at least four collections of your own topic;
  users, media and pages do not count;
- each relation between two collections: one-to-many or many-to-many;
- your one many-to-many relation, and the page that shows it from each side;
- a picture of your drawing. A photo of a paper drawing is fine.

Upload the picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Our content model](content-model.jpg)`. Give the file a name without
spaces, and write that name with the same capitals. Keep faces and names out of the photo.

**Example:** Events: title, date, start time, seats, age group. Speakers: name, short biography.
Rooms: name, floor. Reservations: name, e-mail address. Each event takes place in one room, and
each reservation is for one event (both one-to-many). Events and speakers are many-to-many: each
event's page lists its speakers, and each speaker's page lists their events.

</td></tr></table>

| Collection | Its fields |
| --- | --- |
| Pick-up points (slug `clinics`) | name, slug, day, start time, end time, summary, seats |
| Pick-up times (slug `timeSlots`) | starts at, places, when (Brussels time), and the pick-up point it belongs to |
| Orders (slug `bookings`) | name, e-mail address, note, group size (how many people), and the pick-up time it is for |
| Snacks | name, slug, description, price, category (Chips, Snacks, Sauces, Drinks), vegetarian, allergens |
| Allergens | name, slug, description, and the snacks that contain it |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Pick-up points and pick-up times | One-to-many: a pick-up point has many pick-up times, each pick-up time belongs to one pick-up point |
| Pick-up times and orders | One-to-many: a pick-up time has many orders, each order is for one pick-up time |
| Snacks and allergens | Many-to-many: a snack can contain several allergens, and an allergen is in several snacks |

- **Our many-to-many:** Snacks and allergens. Each snack's page (`/snacks/<slug>`) lists its
  allergens, with a link to each; each allergen's page (`/allergens/<slug>`) lists the snacks that
  contain it, with a link to each.
- **Our drawing:** ![Our content model](content-model.jpg)

## Sitemap

<table width="100%"><tr></tr><tr><td>

**Guidance.** List your 6 to 9 pages in the first table, one row each. A page counts when a user can
reach it from the home page through links. A page that shows one record, such as each event's own
page, counts once. The three pages in the second table do not count towards the 6 to 9: give their
addresses.

**Example:** Events (`/events`): the list of coming events, with its filters. It leads to each
event's page (`/events/<slug>`), which shows the seats left and the reservation form.

</td></tr></table>

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Says what De Gouden Puntzak offers and why you order ahead, with the pick-up point and a link to reserve | Pick-up, Menu, About, Contact, Opening hours |
| Pick-up | `/pickup` | The list of pick-up points, where the menu's "Pick-up" link goes | Each pick-up point's page |
| A pick-up point | `/pickup/<slug>` | Shows the day and hours, the seats inside, the coming pick-up times with their places left, and the order form | The confirmation page |
| Menu | `/snacks` | The list of snacks with their price, which a customer can narrow to one category and to vegetarian snacks | Each snack's page |
| A snack | `/snacks/<slug>` | Shows the snack's description, price, whether it is vegetarian, and its allergens | Each allergen's page, Pick-up |
| An allergen | `/allergens/<slug>` | Explains the allergen and lists the snacks that contain it | Each snack's page |
| About | `/about` | Who runs the chip shop and what the site is for | Pick-up, Contact |
| Contact | `/contact` | The chip shop's address and e-mail address | Home |
| Opening hours | `/opening-hours` | The days and hours the chip shop is open, so a customer knows when to come by or book a pick-up time | Pick-up |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | `/pickup/<slug>/booked` |
| The privacy page | `/privacy` |
| The not-found page | Any address that does not exist, such as `/no-such-page`: the page says it cannot be found and links back to the home page |

## Navigation labels

<table width="100%"><tr></tr><tr><td>

**Guidance.** List the words in your main menu, in the order they appear. Choose the words your
users use, and give your reason where a choice was not obvious.

**Example:** "Home", "What's on", "Speakers", "Visit us", "About". We chose "What's on" over
"Events" because users ask the library's desk "what's on this week?".

</td></tr></table>

- **The words in our main menu:** "Home", "Pick-up", "Menu", "About", "Contact", "opening hours"
- **Why users will understand these words:** Customers of a chip shop ask for "the menu" when they
  want to know what there is and what it costs, so we chose "Menu" over "Snacks", which is only one of
  the four categories. We chose "Pick-up" over "Book" or "Reserve" because the customer comes to pick
  up an order, not to book a seat; the word matches the counter where they collect it. We chose "Opening hours" because customers ask "when are you open?" before they decide to come by.

## Each user task, step by step

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write a numbered list per task, and add a line for each step. Each step names the
page, what the user does and what they see next. The last step is the outcome of the task. Use the
words your buttons and links show: someone who has never seen your site must be able to follow the
steps on the live site without asking you.

**Example:** Task 1: reserve a seat.
1. On the home page, the user chooses "What's on" in the menu.
2. The events list shows the coming events. The user opens "Meet the author".
3. The event's page shows "12 seats left" and the reservation form.
4. The user fills in a name and an e-mail address, and chooses **Reserve my seat**.
5. The confirmation says: "Your seat is reserved. This is a practice project: use made-up details."

</td></tr></table>

**Task 1:** Reserve a pick-up time with the snacks you want

1. On the home page, the user chooses "Pick-up" in the menu.
2. The Pick-up page shows "Pick-up order at De Gouden Puntzak". The user opens it.
3. The pick-up point's page shows the day and hours and the coming pick-up times, each with its
   places left. A full time says "Full".
4. Under "Choose a time", the user chooses a time with places left, fills in a name and an e-mail
   address, and if they like how many people and a note, and chooses **Book this slot**.
5. The confirmation says: "Your booking is saved. This is a practice project: use made-up details;
   no one will contact you."

**Task 2:** Find the vegetarian snacks in a category

1. On the home page, the user chooses "Menu" in the menu.
2. The Menu page shows "All snacks: 7" and every snack with its price. Under "Category" the user
   chooses "Snacks", ticks "Vegetarian only" and chooses **Show snacks**.
3. The page now says "Vegetarian Snacks: 2" and shows only the vegetarian snacks in that category.
   The user opens one of them.
4. The snack's page shows its description, its price, that it is vegetarian, and its allergens.
   The user opens one allergen to see which other snacks contain it.
5. The user knows which vegetarian snack they can order, at what price, and what is in it.
