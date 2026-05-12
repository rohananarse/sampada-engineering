import { defineField, defineType } from 'sanity'

export const productSchema = defineType({
    name: 'product',
    title: 'Product',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Product Title',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'series',
            title: 'Product Series',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'description',
            title: 'Product Description',
            type: 'text',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'image',
            title: 'Product Image',
            type: 'image',
            options: {
                hotspot: true,
            },
            validation: (Rule) => Rule.required(),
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
                            title: 'Specification Label',
                            type: 'string',
                        }),
                        defineField({
                            name: 'value',
                            title: 'Specification Value',
                            type: 'string',
                        }),
                    ],
                }),
            ],
        }),
        defineField({
            name: 'icon',
            title: 'Material Symbol Icon',
            type: 'string',
            description: 'e.g., build, bolt, flight_takeoff',
        }),
        defineField({
            name: 'category',
            title: 'Category',
            type: 'string',
            options: {
                list: [
                    { title: 'Precision Series', value: 'precision' },
                    { title: 'Electrical Systems', value: 'electrical' },
                    { title: 'Structural Components', value: 'structural' },
                    { title: 'Precision Components', value: 'components' },
                ],
            },
        }),
    ],
    preview: {
        select: {
            title: 'title',
            subtitle: 'series',
        },
    },
})
