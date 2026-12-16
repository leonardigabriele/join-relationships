import type { CollectionConfig } from 'payload'

export const Performance: CollectionConfig = {
  slug: 'performances',
  access: {
    read: () => ({
      _status: {
        equals: 'published',
      },
    }),
  },
  versions: {
    drafts: true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'event',
      type: 'relationship',
      relationTo: 'events',
      required: true,
    },
    {
      name: 'venue',
      type: 'relationship',
      relationTo: 'venues',
      required: true,
    },
  ],
}
