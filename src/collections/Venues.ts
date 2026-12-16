import type { CollectionConfig } from 'payload'

export const Venues: CollectionConfig = {
  slug: 'venues',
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
      name: 'performances',
      type: 'join',
      collection: 'performances',
      on: 'venue',
    },
  ],
}
