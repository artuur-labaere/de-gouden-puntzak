For teams; a learner working alone can delete this file.

# Team agreement

How our team works together. Every member reads it at the start, and we read it again when something goes wrong.

## Members, roles and pairs

| Role | Member | Works in a pair with |
| --- | --- | --- |
| Releases and repository | Artuur | Matteo |
| Content model and data | Artuur | Matteo |
| The informational task | Matteo | Artuur |
| The transactional task | Gust | Milan |
| Design and accessibility | Milan | Gust |
| Research and testing | Milan | Gust |

- **How we share the roles:** As the course's default for a team of four. Artuur is the owner: the repository, the Vercel project and the Neon database are in his accounts, so he does every step that needs them. Matteo pairs with Artuur because the menu filter and the allergen pages depend most on the collections Snacks, Categories and Allergens. Gust pairs with Milan because the pick-up reservation is our primary task, and it is tested first and most.

## How we communicate

- **Where we talk:** one team in Microsoft Teams, for everything about the project.
- **How quickly we answer a teammate:** within one working day.
- **When and how long we meet:** every Sunday for 30 minutes, online in Microsoft Teams.
- **Where we write down what we agreed:** in a short note of three lines in the Teams channel after each meeting, written by the member who holds research and testing (Milan).

## How we decide

- **What a role holder decides alone:** everything inside their role, such as the wording of a page or the layout of the filter; they tell the team in the Teams channel.
- **What needs the pair:** a change that touches both members of a pair, such as a new field that the menu filter needs.
- **What needs the whole team:** a change to the brief, to the steps of a user task, or to the collections of the content model.
- **How we settle a disagreement, and when we write a decision record:** if we cannot agree in one meeting, the role holder decides and writes a decision record in `docs/decisions.md`.

## When a pull request is done

The author of a pull request merges it when all of this is true:

- The author tried the change on its preview, at a narrow width too when something visible changed.
- Its AI note is filled in.
- The starter's checks have finished. The author read what they say, and fixed what a red check found when that was possible.
- A change to the content model has its migration. Only the content-model pair (Artuur and Matteo) creates migrations.
- A change to the pick-up form is tried once on the preview with a full pick-up time before it is merged, because a full pick-up time must never accept an order.
- A change to the menu filter is tried once by opening a filtered menu's address in a new private window, because a shared link must show the same snacks.

We ask a teammate for a review when the author is not sure of a change.

## The AI note

Every pull request has the section *AI note: what I asked AI, and what I checked*, under that exact heading. The note is one or two lines and has two parts: *What I asked AI* and *What I checked*. When no AI tool was used, the note says "No AI used".

- **How we check what an AI tool wrote before we use it:** we ask for one bounded change and name the file; the author reads every changed line in Files changed, runs the same user task on the laptop and on the preview, and never puts real personal data into an AI tool.

## When someone stops contributing

- **What counts as stopping for us:** no answer in the Teams channel for three working days, or a task still open a week after its agreed date.
- **What the pair does first:** the pair partner contacts the member directly and asks what help they need.
- **What the whole team does next:** at the next Sunday meeting we agree a new date and, if needed, a smaller task; if it happens a second time, we share that member's tasks out again.
- **How we record what happened:** We change this agreement when we share the roles or the work again.

## Agreed by

| Member | Date |
| --- | --- |
| Artuur | 13 December 2026 |
| Gust | 13 December 2026 |
| Matteo | 13 December 2026 |
| Milan | 13 December 2026 |
