import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { price, slug } from './fields'

// A snack on the menu of the chip shop, such as chips, a frikandel or a sauce.
export const Snacks: CollectionConfig = {
  slug: 'snacks',
  labels: { singular: 'Snack', plural: 'Snacks' },
  admin: { useAsTitle: 'name' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slug,
    { name: 'description', type: 'textarea' },
    price,
    {
      name: 'category',
      type: 'select',
      options: ['Chips', 'Snacks', 'Sauces', 'Drinks'],
      admin: { description: 'The part of the menu this snack belongs to.' },
    },
    {
      name: 'vegetarian',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Tick when the snack has no meat or fish.' },
    },
{
  name: 'allergens',
  type: 'relationship',
  relationTo: 'allergens',
  hasMany: true,
},

  ],
}