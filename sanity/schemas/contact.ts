import { defineField, defineType } from 'sanity'

export const contactSchema = defineType({
    name: 'contact',
    title: 'Contact Information',
    type: 'document',
    fields: [
        defineField({
            name: 'phone',
            title: 'Phone Number',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'email',
            title: 'Email Address',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'address',
            title: 'Physical Address',
            type: 'text',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'operationalHours',
            title: 'Operational Hours',
            type: 'array',
            of: [
                defineField({
                    type: 'object',
                    fields: [
                        defineField({
                            name: 'day',
                            title: 'Day',
                            type: 'string',
                        }),
                        defineField({
                            name: 'hours',
                            title: 'Working Hours',
                            type: 'string',
                        }),
                    ],
                }),
            ],
        }),
        defineField({
            name: 'whatsappNumber',
            title: 'WhatsApp Business Number',
            type: 'string',
        }),
        defineField({
            name: 'mapImage',
            title: 'Location Map Image',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),
    ],
    preview: {
        select: {
            title: 'email',
        },
    },
})
