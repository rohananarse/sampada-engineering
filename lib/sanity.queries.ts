import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

const client = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
    useCdn: true,
    apiVersion: '2024-05-12',
})

const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
    return builder.image(source)
}

// Fetch functions
export async function getHeroContent() {
    const query = `*[_type == "hero"][0]{
    title,
    subtitle,
    description,
    primaryCta,
    secondaryCta,
    backgroundImage,
    established
  }`
    return await client.fetch(query)
}

export async function getProducts() {
    const query = `*[_type == "product"] | order(title asc){
    _id,
    title,
    series,
    description,
    image,
    specifications,
    icon,
    category
  }`
    return await client.fetch(query)
}

export async function getCapabilities() {
    const query = `*[_type == "capability"] | order(title asc){
    _id,
    title,
    description,
    image,
    specifications,
    features,
    category
  }`
    return await client.fetch(query)
}

export async function getContactInfo() {
    const query = `*[_type == "contact"][0]{
    phone,
    email,
    address,
    operationalHours,
    whatsappNumber,
    mapImage
  }`
    return await client.fetch(query)
}

export async function getStats() {
    const query = `*[_type == "stat"] | order(order asc){
    label,
    value
  }`
    return await client.fetch(query)
}
