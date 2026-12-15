import type { CollectionConfig } from 'payload'

export const Venue: CollectionConfig = {
  slug: 'venues',
  access: {
    read: () => true,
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
      collection: "performances",
      on: "venue"
    },
  ],
}
