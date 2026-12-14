// One allergen, /allergens/<slug>: the other side of our many-to-many. It lists every snack that
// contains it, read through the join `snacks` on the allergens (src/collections/Allergens.ts).
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

// cache(): the page and its browser-tab title ask for the same record once per visit.
const findAllergen = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({
    collection: 'allergens',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
    joins: { snacks: { limit: 100, sort: 'name' } },
  })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const allergen = await findAllergen((await params).slug)
  return allergen ? { title: allergen.name } : {}
}

export default async function AllergenPage({ params }: Props) {
  const allergen = await findAllergen((await params).slug)
  if (!allergen) notFound()
  const snacks = (allergen.snacks?.docs ?? []).filter((snack) => typeof snack === 'object')

  return (
    <div className="grid gap-block pb-6">
      <ParentLink href="/snacks" label="Menu" current={allergen.name} />
      <PageTitle title={allergen.name} intro={allergen.description} className="mt-3 sm:mt-4" />
      <section aria-labelledby="snacks" className="grid max-w-3xl gap-3">
        <h2 id="snacks" className="text-2xl">
          {snacks.length === 0 ? `No snack on our menu contains ${allergen.name}` : `Snacks that contain ${allergen.name}`}
        </h2>
        <ul className="grid gap-1">
          {snacks.map((snack) => (
            <li key={snack.id}>
              <Link href={`/snacks/${snack.slug}`}>{snack.name}</Link>
            </li>
          ))}
        </ul>
        <p className="text-ink-soft">This is a practice project: the allergen data is test data, not real medical advice.</p>
      </section>
    </div>
  )
}