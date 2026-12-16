import type { CollectionConfig } from 'payload'

export const Genres: CollectionConfig = {
  slug: 'genres',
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
      name: 'events',
      type: 'join',
      collection: 'events',
      on: 'genres',
    },
  ],
}
