import type { CollectionConfig } from 'payload'

export const Event: CollectionConfig = {
  slug: 'events',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'eventTypes',
      type: 'relationship',
      relationTo: 'event-types',
      hasMany: true,
    },
    {
      name: 'performances',
      type: 'join',
      collection: "performances",
      on: "event"
    },
  ],
}
