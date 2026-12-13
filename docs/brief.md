# Project brief
 
Written by: Gust, Artuur, Milan and Matteo (Team 22)
 
The short description of our site: who it is for and what it does. The details are in `docs/requirements.md`.
 
## What the site is for
 
- **The promise:** Frituur De Gouden Puntzak helps hungry customers to reserve a pick-up time for their snacks, so that the chip shop knows how many orders to prepare in each quarter of an hour.
- **Who runs it:** a small family-run chip shop with one owner and two staff members behind the counter.
- **What it offers:** chips, snacks, sauces and drinks to take away, ready at a pick-up time the customer chose, and clear information about the allergens in every snack.
- **Real or made up:** made up. Frituur De Gouden Puntzak does not exist.
 
## Its users
 
| Kind of user | What they come to do | What they have when it is done |
| --- | --- | --- |
| A customer who wants food without queuing | Reserves a pick-up time with the snacks they want | A confirmed pick-up time, and their order is ready when they arrive |
| A customer with a diet or an allergy | Looks for vegetarian snacks in a category and checks the allergens of each snack | A snack they can safely order |
| The owner of the chip shop | Checks which orders come in for each pick-up time | Knows how many orders to prepare, and which snacks, before the customers arrive |
 
| Comparable site (its address) | Date we looked | One thing we learned from it |
| --- | --- | --- |
| Frituur NiYo on Takeaway.com (https://www.takeaway.com/be-en/menu/frituur-niyo) | 13 December 2026 | The menu is grouped by category with a price per item, and customers can schedule a collection for later. |
| My Frituur app (https://apps.apple.com/us/app/-/id6738079282) | 13 December 2026 | Ordering ahead is sold as a way to avoid a long queue, which is the same need our pick-up time serves. |
 
| What we do not know yet | How and when we will find out |
| --- | --- |
| How many orders the kitchen can make in one quarter of an hour (we assume 6), and which snacks it needs to know per order | We ask a real chip shop owner before Hand-in 2. |
| Whether customers want to order ahead on their phone, and whether they look for vegetarian snacks | We ask five customers at a chip shop before Hand-in 2. |
 
## The two tasks, ranked
 
1. **Task 1 (the primary task):** Reserve a pick-up time with the snacks you want.
   - **Type:** transactional
   - **Outcome:** the order is saved for a pick-up time that still had places, and the customer sees an honest confirmation with the time and the snacks.
   - **When it fails:** the customer queues or arrives to find nothing ready, and the kitchen gets more orders at once than it can make.
2. **Task 2:** Find the vegetarian snacks in a category.
   - **Type:** informational
   - **Outcome:** the customer sees the matching snacks with their price, and on each snack's page its allergens.
   - **When it fails:** the customer can still ask at the counter, but loses time and may order something they cannot eat.
 
**Why task 1 must work first:** the reservation is the only way the chip shop knows how many orders to prepare for each pick-up time. Without it, the site saves the customer no time at all. Finding a snack helps, but a customer can still ask at the counter.
 
## Constraints
 
- Test data only: made-up names, e-mail addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- The allergen information on the site is test data and is not real medical advice. The chip shop has one owner and no budget for paid software.
 
## Not in this version
 
| Left out | Why | We look at it again when |
| --- | --- | --- |
| Online payment | The project takes no payments; customers pay at the counter. | The chip shop wants to cut the time at the counter and has a budget for a payment service. |
| Delivery to the customer's home | The chip shop has no driver; the need is to skip the queue, not to deliver. | Customers ask for delivery more than once a week. |
| Customer accounts and order history | A pick-up order needs only a name and an e-mail address. | Customers ask to repeat an earlier order quickly. |
