import { createClient } from 'next-sanity'

export const client = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
    apiVersion: '2024-05-12',
    useCdn: true,
})

export async function sanityFetch({
    query,
    params = {},
    tags,
}: {
    query: string
    params?: Record<string, any>
    tags?: string[]
}) {
    return client.fetch(query, params, {
        next: { revalidate: 60, tags: tags || [] },
    })
}
