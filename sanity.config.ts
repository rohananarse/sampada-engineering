import { defineConfig } from 'sanity'
import { schemaTypes } from './sanity/schemas'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID
const dataset = process.env.SANITY_STUDIO_DATASET

export default defineConfig({
    name: 'sampada-engineering-cms',
    title: 'Sampada Engineering CMS',
    projectId: projectId || '',
    dataset: dataset || 'production',

    schema: {
        types: schemaTypes,
    },
})
