import type { CollectionConfig } from 'payload'

export const EventType: CollectionConfig = {
  slug: 'event-types',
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
      name: 'events',
      type: 'join',
      collection: "events",
      on: "eventTypes"
    },
  ],
}
