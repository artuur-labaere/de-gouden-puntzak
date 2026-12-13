import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// An allergen a snack can contain, such as gluten, milk or mustard.
export const Allergens: CollectionConfig = {
  slug: 'allergens',
  labels: { singular: 'Allergen', plural: 'Allergens' },
  admin: { useAsTitle: 'name' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slug,
    { name: 'description', type: 'textarea' },
        {
      name: 'snacks',
      type: 'join',
      collection: 'snacks',
      on: 'allergens',
    },
  ],
}