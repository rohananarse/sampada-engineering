import { defineField, defineType } from 'sanity'

export const statSchema = defineType({
    name: 'stat',
    title: 'Company Stat',
    type: 'document',
    fields: [
        defineField({
            name: 'label',
            title: 'Stat Label',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'value',
            title: 'Stat Value (with + or text)',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'order',
            title: 'Display Order',
            type: 'number',
            validation: (Rule) => Rule.required(),
        }),
    ],
    preview: {
        select: {
            title: 'label',
            subtitle: 'value',
        },
    },
})
