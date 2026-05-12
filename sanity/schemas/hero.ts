import { defineField, defineType } from 'sanity'

export const heroSchema = defineType({
    name: 'hero',
    title: 'Hero Section',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Hero Title',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'subtitle',
            title: 'Hero Subtitle',
            type: 'text',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'description',
            title: 'Hero Description',
            type: 'text',
            rows: 3,
        }),
        defineField({
            name: 'primaryCta',
            title: 'Primary CTA Button Text',
            type: 'string',
        }),
        defineField({
            name: 'secondaryCta',
            title: 'Secondary CTA Button Text',
            type: 'string',
        }),
        defineField({
            name: 'backgroundImage',
            title: 'Background Image',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),
        defineField({
            name: 'established',
            title: 'Established Year',
            type: 'string',
        }),
    ],
    preview: {
        select: {
            title: 'title',
        },
    },
})
