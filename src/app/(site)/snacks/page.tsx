// The menu, /snacks, where the main menu's "Menu" link goes. It lists every snack by category, with its
// price and whether it is vegetarian, and links to each snack's own page. The filter for task 2
// (category and "Vegetarian only") comes later, with recipe R7.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { Badge } from '@/components/ui/badge'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { formatPrice } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Menu',
  description: 'The chips, snacks, sauces and drinks of De Gouden Puntzak, with their prices and allergens.',
}

// The order of the menu's parts: the same as the options of the category field (src/collections/Snacks.ts).
const CATEGORIES = ['Chips', 'Snacks', 'Sauces', 'Drinks'] as const

export default async function MenuPage() {
  const payload = await getPayload({ config })
  const snacks = (await payload.find({ collection: 'snacks', sort: 'name', depth: 0, limit: 200 })).docs
  // A snack without a category goes under "Other", so it is never left off the menu.
  const groups = [...CATEGORIES, 'Other'].map((category) => ({
    category,
    snacks: snacks.filter((snack) => (snack.category ?? 'Other') === category),
  }))

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title="Menu" intro="Our chips, snacks, sauces and drinks. Open a snack to see what is in it." />
      {snacks.length === 0 ? (
        <Notice tone="warning" label="Not ready yet" className="max-w-3xl">
          <p>The menu is not online yet. Check back soon.</p>
        </Notice>
      ) : (
        groups
          .filter((group) => group.snacks.length > 0)
          .map((group) => (
            <section key={group.category} aria-labelledby={`menu-${group.category}`} className="grid gap-4">
              <h2 id={`menu-${group.category}`} className="text-2xl">{group.category}</h2>
              <ul className="grid gap-block sm:grid-cols-2 lg:grid-cols-3">
                {group.snacks.map((snack) => (
                  <li key={snack.id} className="grid">
                    <FramedCard title={snack.name} href={`/snacks/${snack.slug}`} accent="yellow">
                      <p className="font-semibold">{formatPrice(snack.price)}</p>
                      {snack.vegetarian && <Badge tone="mint">Vegetarian</Badge>}
                    </FramedCard>
                  </li>
                ))}
              </ul>
            </section>
          ))
      )}
    </div>
  )
}