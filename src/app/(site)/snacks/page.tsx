// The menu, /snacks, where the main menu's "Menu" link goes. It lists every snack by category, with its
// price and whether it is vegetarian, and links to each snack's own page.
// The filter for task 2 (recipe R7) is in the address: /snacks?category=snacks&vegetarian=yes lists only
// the vegetarian snacks in the category Snacks. The filter is a plain form that sends with GET, so it
// works without JavaScript, the Back button returns to it, and a filtered menu can be shared as a link.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { ButtonLink } from '@/components/site/ButtonLink'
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

// The address's ?category=...&vegetarian=yes (Next.js passes it; a test may call the page without it).
type Props = { searchParams?: Promise<{ category?: string; vegetarian?: string }> }

export default async function MenuPage({ searchParams }: Props = {}) {
  const { category = '', vegetarian = '' } = (await searchParams) ?? {}
  // The category chosen, or none when the address names no known category (then the whole menu shows).
  const chosen = CATEGORIES.find((name) => name.toLowerCase() === category.toLowerCase())
  const onlyVegetarian = vegetarian === 'yes'
  const filtered = Boolean(chosen) || onlyVegetarian

  const payload = await getPayload({ config })
  const all = (await payload.find({ collection: 'snacks', sort: 'name', depth: 0, limit: 200 })).docs
  const snacks = all.filter(
    (snack) => (!chosen || snack.category === chosen) && (!onlyVegetarian || snack.vegetarian === true),
  )
  // A snack without a category goes under "Other", so it is never left off the menu.
  const groups = [...CATEGORIES, 'Other'].map((name) => ({
    category: name,
    snacks: snacks.filter((snack) => (snack.category ?? 'Other') === name),
  }))

  const summary = [onlyVegetarian ? 'Vegetarian' : '', chosen ?? (onlyVegetarian ? 'snacks' : '')]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title="Menu" intro="Our chips, snacks, sauces and drinks. Open a snack to see what is in it." />

      <form method="get" className="flex flex-wrap items-end gap-4">
        <div className="grid gap-2">
          <Label htmlFor="category">Category</Label>
          <NativeSelect id="category" name="category" defaultValue={chosen?.toLowerCase() ?? ''}>
            <NativeSelectOption value="">All categories</NativeSelectOption>
            {CATEGORIES.map((name) => (
              <NativeSelectOption key={name} value={name.toLowerCase()}>
                {name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <div className="flex min-h-11 items-center gap-3">
          <input
            id="vegetarian"
            type="checkbox"
            name="vegetarian"
            value="yes"
            defaultChecked={onlyVegetarian}
            className="size-5 accent-ink"
          />
          <Label htmlFor="vegetarian">Vegetarian only</Label>
        </div>
        <Button type="submit">Show snacks</Button>
      </form>

      {/* role="status": a screen reader reads out how many snacks the filter left. */}
      <p role="status" className="font-semibold">
        {filtered ? `${summary}: ${snacks.length}` : `All snacks: ${snacks.length}`}
      </p>

      {all.length === 0 ? (
        <Notice tone="warning" label="Not ready yet" className="max-w-3xl">
          <p>The menu is not online yet. Check back soon.</p>
        </Notice>
      ) : snacks.length === 0 ? (
        <Notice tone="warning" label="No snack" className="max-w-3xl">
          <p>No snack matches this filter.</p>
          <ButtonLink href="/snacks" variant="secondary" className="mt-2 w-fit">Show the whole menu</ButtonLink>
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
