import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    agenda: defineCollection({
      label: 'Agenda de eventos',
      titleField: 'title',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        eventDate: fields.date(),
        time: z.string().min(1),
        place: z.string().min(1),
        eventType: z.string().min(1),
        availability: z.enum(['available', 'occupied']),
        published: z.boolean().default(true),
      }),
    }),
  },
})
