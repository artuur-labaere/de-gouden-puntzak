// The home page. It shows what a user comes to do: book the Pick-up. Everything on it comes from
// the records editors keep in /admin (the home page's title and intro, the clinic, and the pricing rule
// in the Site facts global), never from a copy typed here, so a fact changed in /admin is right on
// every page at once.
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Hero } from '@/components/site/Hero'
import { Notice } from '@/components/site/Notice'
import { Badge } from '@/components/ui/badge'
import { SITE_NAME } from '@/content/campus-cycle'
import { formatPrice, formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

// Read the database on every visit, never once while the site is built: editors' changes then show
// at once, and the build needs no database.
export const dynamic = 'force-dynamic'

// The home page's picture, from the media library. To use another one, upload it in /admin and put
// its file name here.
const HOME_IMAGE = 'frituur-home'

// "How it works": the three steps of ordering ahead, in the order the customer does them.
const STEPS = [
  { title: 'Reserve a time', text: 'Choose a pick-up time online that still has places left.' },
  { title: 'Order at the counter', text: 'Tell us at the counter what you would like: chips, snacks, sauces or drinks.' },
  { title: 'Pick up and pay', text: 'Your order is ready at your time. You pay when you pick it up.' },
]

export default async function HomePage() {
  const payload = await getPayload({ config })
  // One after the other, not all at once: simple to read, and quick enough for a page this small.
  const home = (await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, limit: 1 })).docs[0]
  const picture = (await payload.find({ collection: 'media', where: { filename: { contains: HOME_IMAGE } }, limit: 1 })).docs[0]
  // The newest clinic: the one a user can book now.
  const clinic = (await payload.find({ collection: 'clinics', sort: '-createdAt', depth: 0, limit: 1 })).docs[0]
  // The facts several pages share, such as the pricing rule (src/globals/SiteFacts.ts).
  const facts = await payload.findGlobal({ slug: 'site-facts', depth: 0 })
  // "From our menu": three snacks from the menu's "Snacks" part, to show what there is and what it costs.
  const snacks = (
    await payload.find({ collection: 'snacks', where: { category: { equals: 'Snacks' } }, sort: 'name', depth: 0, limit: 3 })
  ).docs

  return (
    <div className="grid gap-section pt-6 sm:pt-10">
      <Hero
        title={home?.title ?? SITE_NAME}
        text={home?.intro}
        image={imageFrom(picture)}
        actions={
          <ButtonLink href={clinic ? `/pickup/${clinic.slug}` : '/pickup'} size="lg">
            Pick-up
          </ButtonLink>
        }
      />

      <section aria-labelledby="how" className="grid gap-block">
        <h2 id="how" className="text-3xl">How it works</h2>
        <ol className="grid gap-block sm:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="framed grid content-start gap-2 p-6 offset-yellow">
              <span aria-hidden="true" className="font-heading text-4xl font-bold text-ink">{index + 1}</span>
              <h3 className="text-xl">{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {snacks.length > 0 && (
        <section aria-labelledby="menu" className="grid gap-block">
          <h2 id="menu" className="text-3xl">From our menu</h2>
          <ul className="grid gap-block sm:grid-cols-3">
            {snacks.map((snack) => (
              <li key={snack.id} className="grid">
                <FramedCard title={snack.name} href={`/snacks/${snack.slug}`} accent="yellow">
                  <p className="font-semibold">{formatPrice(snack.price)}</p>
                  {snack.vegetarian && <Badge tone="mint">Vegetarian</Badge>}
                </FramedCard>
              </li>
            ))}
          </ul>
          <ButtonLink href="/snacks" variant="secondary" className="w-fit">See the whole menu</ButtonLink>
        </section>
      )}

      <section aria-labelledby="clinic" className="grid gap-block lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-start">
        <div className="framed grid content-start gap-4 p-6 offset-coral sm:p-8">
          <Badge tone="coral">Skip the queue</Badge>
          <h2 id="clinic" className="text-2xl">Pick-up</h2>
          {clinic ? (
            <>
              <p className="font-semibold">{clinic.name} · {formatWhen(clinic)}</p>
              <p>{clinic.summary}</p>
              <ButtonLink href={`/pickup/${clinic.slug}`} className="w-fit">Book a time slot</ButtonLink>
            </>
          ) : (
            <>
              <p className="font-semibold">Online pick-up opens soon</p>
              <p>When it opens, you can reserve a pick-up time here and collect your order at the counter.</p>
            </>
          )}
        </div>
        {facts.pricingRule && (
          <Notice>
            <p>{facts.pricingRule}</p>
          </Notice>
        )}
      </section>
    </div>
  )
}