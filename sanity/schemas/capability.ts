import { defineField, defineType } from 'sanity'

export const capabilitySchema = defineType({
    name: 'capability',
    title: 'Capability / Machinery',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Machinery Title',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'image',
            title: 'Machinery Image',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),
        defineField({
            name: 'specifications',
            title: 'Specifications',
            type: 'array',
            of: [
                defineField({
                    type: 'object',
                    fields: [
                        defineField({
                            name: 'label',
                            title: 'Spec Label',
                            type: 'string',
                        }),
                        defineField({
                            name: 'value',
                            title: 'Spec Value',
                            type: 'string',
                        }),
                    ],
                }),
            ],
        }),
        defineField({
            name: 'features',
            title: 'Features',
            type: 'array',
            of: [
                defineField({
                    type: 'object',
                    fields: [
                        defineField({
                            name: 'name',
                            title: 'Feature Name',
                            type: 'string',
                        }),
                        defineField({
                            name: 'description',
                            title: 'Feature Description',
                            type: 'text',
                        }),
                    ],
                }),
            ],
        }),
        defineField({
            name: 'category',
            title: 'Category',
            type: 'string',
            options: {
                list: [
                    { title: 'Machinery Showcase', value: 'machinery' },
                    { title: 'Tool Room', value: 'toolroom' },
                ],
            },
        }),
    ],
    preview: {
        select: {
            title: 'title',
            subtitle: 'category',
        },
    },
})
