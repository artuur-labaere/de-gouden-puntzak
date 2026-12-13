Content and structure

Written by: Artuur (content model and data), with Matteo, Gust and Milan (Team 22)

What content your site holds and how it is organised. It is read by everyone who adds a page or a field, so the site keeps one structure.

The collection our transactional task saves into is named in src/course-check.config.ts: the pick-up orders are saved in bookings, and the text field that names an order is name.

Content inventory
Content	User question	Source	Kept up to date by (a role)	Pages	Status
Pick-up day and hours (Friday 15:00 to 21:00), and where the counter is	When and where can I pick up my order?	The opening hours the owner gave the team (made up: Frituur De Gouden Puntzak does not exist)	The owner, in /admin under Pick-up points	Home, Pick-up, the pick-up point's page	written
Pick-up times and the places left in each	Is there still room at the time I want?	The kitchen's capacity: we assume 6 orders per quarter of an hour; to confirm with a real chip shop owner before Hand-in 2	The owner, in /admin under Time Slots	The pick-up point's page	written
The order form: name, e-mail address, how many people, note	What do I have to fill in to reserve?	The fields of the booking form (src/components/site/BookingForm.tsx)	The transactional task pair (Gust and Milan)	The pick-up point's page	checked
The confirmation text: that the order is saved, and that this is a practice project with made-up data	Is my order really saved?	The confirmation page after a test booking on the live site	The transactional task pair (Gust and Milan)	The confirmation page	checked
Snacks: name, description, price, category (Chips, Snacks, Sauces, Drinks)	What can I order, and what does it cost?	The owner's menu and price list (made up)	The owner, in /admin under Snacks	Menu, each snack's page	to write
Whether a snack is vegetarian	What can I eat if I do not eat meat or fish?	The owner's recipes and the supplier's product sheets (made up)	The owner, in /admin under Snacks; a staff member checks it	Menu, each snack's page	to write
The allergens of each snack, and for each allergen the snacks that contain it	Is there anything in this snack I must not eat?	The supplier's product sheets; in Belgium a snack bar must tell customers which allergens its food contains. The data on this site is test data, not real medical advice	The owner, in /admin under Snacks and Allergens; a staff member checks it after every change to a recipe or supplier	Each snack's page, each allergen's page	to write
The chip shop's address and e-mail address	How do I reach the chip shop?	The Site facts in /admin (made up: the address ends in .example)	The owner, in /admin under Site facts	Contact, footer	written
Privacy text: what an order stores (name, e-mail address, pick-up time, how many people, note) and who can see it	What happens to my details?	The fields of the booking form and the bookings collection	The transactional task pair writes it; the owner checks it	Privacy	written
About text: who runs the chip shop and what the site is for	Who are you, and why should I order ahead?	The project brief (docs/brief.md)	Artuur (content model and data)	About, Home	written
Content model
Collection	Its fields
Pick-up points (slug clinics)	name, slug, day, start time, end time, summary, seats
Pick-up times (slug timeSlots)	starts at, places, when (Brussels time), and the pick-up point it belongs to
Orders (slug bookings)	name, e-mail address, note, group size (how many people), and the pick-up time it is for
Snacks	name, slug, description, price, category (Chips, Snacks, Sauces, Drinks), vegetarian, allergens
Allergens	name, slug, description, and the snacks that contain it
Relation between	One-to-many or many-to-many
Pick-up points and pick-up times	One-to-many: a pick-up point has many pick-up times, each pick-up time belongs to one pick-up point
Pick-up times and orders	One-to-many: a pick-up time has many orders, each order is for one pick-up time
Snacks and allergens	Many-to-many: a snack can contain several allergens, and an allergen is in several snacks
Our many-to-many: Snacks and allergens. Each snack's page (/snacks/<slug>) lists its allergens, with a link to each; each allergen's page (/allergens/<slug>) lists the snacks that contain it, with a link to each.
Our drawing: Our content model
Sitemap
Page	Address	Its job	Leads to
Home	/	Says what De Gouden Puntzak offers and why you order ahead, with the pick-up point and a link to reserve	Pick-up, Menu, About, Contact
Pick-up	/pickup	The list of pick-up points, where the menu's "Pick-up" link goes	Each pick-up point's page
A pick-up point	/pickup/<slug>	Shows the day and hours, the seats inside, the coming pick-up times with their places left, and the order form	The confirmation page
Menu	/snacks	The list of snacks with their price, which a customer can narrow to one category and to vegetarian snacks	Each snack's page
A snack	/snacks/<slug>	Shows the snack's description, price, whether it is vegetarian, and its allergens	Each allergen's page, Pick-up
An allergen	/allergens/<slug>	Explains the allergen and lists the snacks that contain it	Each snack's page
About	/about	Who runs the chip shop and what the site is for	Pick-up, Contact
Contact	/contact	The chip shop's address and e-mail address	Home
Page that does not count	Address
The confirmation page	/pickup/<slug>/booked
The privacy page	/privacy
The not-found page	Any address that does not exist, such as /no-such-page: the page says it cannot be found and links back to the home page
Navigation labels
The words in our main menu: "Home", "Pick-up", "Menu", "About", "Contact"
Why users will understand these words: Customers of a chip shop ask for "the menu" when they want to know what there is and what it costs, so we chose "Menu" over "Snacks", which is only one of the four categories. We chose "Pick-up" over "Book" or "Reserve" because the customer comes to pick up an order, not to book a seat; the word matches the counter where they collect it.
Each user task, step by step

Task 1: Reserve a pick-up time with the snacks you want

On the home page, the user chooses "Pick-up" in the menu.
The Pick-up page shows "Pick-up order at De Gouden Puntzak". The user opens it.
The pick-up point's page shows the day and hours and the coming pick-up times, each with its places left. A full time says "Full".
Under "Choose a time", the user chooses a time with places left, fills in a name and an e-mail address, and if they like how many people and a note, and chooses Book this slot.
The confirmation says: "Your booking is saved. This is a practice project: use made-up details; no one will contact you."

Task 2: Find the vegetarian snacks in a category

On the home page, the user chooses "Menu" in the menu.
The Menu page shows all snacks with their price. The user chooses the category "Snacks", ticks "Vegetarian only" and applies the filter.
The list now shows only the vegetarian snacks in that category. The user opens one of them.
The snack's page shows its description, its price, that it is vegetarian, and its allergens. The user opens one allergen to see which other snacks contain it.
The user knows which vegetarian snack they can order, at what price, and what is in it.
