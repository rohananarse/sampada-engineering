import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET

export default defineConfig({
    name: 'sampada-engineering-cms',
    title: 'Sampada Engineering CMS',
    projectId: projectId || '',
    dataset: dataset || 'production',

    plugins: [
        structureTool(),
        visionTool(),
    ],

    schema: {
        types: [],
    },
})
