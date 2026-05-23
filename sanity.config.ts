import { defineConfig } from 'sanity'
import { schemaTypes } from './sanity/schemas'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || '06sl6cnc'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

export default defineConfig({
    name: 'sampada-engineering-cms',
    title: 'Sampada Engineering CMS',
    projectId: projectId,
    dataset: dataset,

    basePath: '/studio',

    schema: {
        types: schemaTypes,
    },

    plugins: [],
})
