// One snack, /snacks/<slug>: one side of our many-to-many. It shows the snack's price, whether it is
// vegetarian, and its allergens, each as a link to the allergen's own page (src/app/(site)/allergens).
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { ButtonLink } from '@/components/site/ButtonLink'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import { Badge } from '@/components/ui/badge'
import { formatPrice } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

// cache(): the page and its browser-tab title ask for the same record once per visit.
// depth 1: the allergens come back as records with their name and slug, not only their ids.
const findSnack = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({ collection: 'snacks', where: { slug: { equals: slug } }, depth: 1, limit: 1 })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const snack = await findSnack((await params).slug)
  return snack ? { title: snack.name } : {}
}

export default async function SnackPage({ params }: Props) {
  const snack = await findSnack((await params).slug)
  if (!snack) notFound()
  const allergens = (snack.allergens ?? []).filter((allergen) => typeof allergen === 'object')

  return (
    <div className="grid gap-block pb-6">
      <ParentLink href="/snacks" label="Menu" current={snack.name} />
      <PageTitle title={snack.name} intro={snack.description} className="mt-3 sm:mt-4">
        <div className="flex flex-wrap gap-2">
          <Badge tone="yellow">{formatPrice(snack.price)}</Badge>
          {snack.category && <Badge tone="outline">{snack.category}</Badge>}
          {snack.vegetarian && <Badge tone="mint">Vegetarian</Badge>}
        </div>
      </PageTitle>
      <section aria-labelledby="allergens" className="grid max-w-3xl gap-3">
        <h2 id="allergens" className="text-2xl">Allergens</h2>
        {allergens.length === 0 ? (
          <p>No allergens are listed for this snack. Ask at the counter if you are not sure.</p>
        ) : (
          <ul className="grid gap-1">
            {allergens.map((allergen) => (
              <li key={allergen.id}>
                <Link href={`/allergens/${allergen.slug}`}>{allergen.name}</Link>
              </li>
            ))}
          </ul>
        )}
        <p className="text-ink-soft">This is a practice project: the allergen data is test data, not real medical advice.</p>
      </section>
      <ButtonLink href="/pickup" className="w-fit">Reserve a pick-up time</ButtonLink>
    </div>
  )
}