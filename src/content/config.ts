import { defineCollection, z } from "astro:content";


const productCollection = defineCollection({
    type: "content",
    schema: z.object({
        productName: z.string(),
        uniqueSellingPoint: z.string(),
        brand: z.string(),
        location: z.string(),
        photoStatus: z.string(),
        pricePerUnit: z.number(),
        unit: z.string(),
        minimumOrderQty: z.number(),
        certifications: z.array(z.string()),
        awards: z.array(z.string()).optional(),
        image: z.array(z.string()),
        socialMedia: z
            .object({
                facebook: z.string().url().optional(),
            })
            .optional(),
        story: z.string().optional(),
    })
})


// blog collection
const blogCollection = defineCollection({
    type: "content",
    schema: z.object({
        title: z.string(),
        description: z.string(),
        images: z.array(z.string())
    })
})


export const collections = {
    products: productCollection,
    blog: blogCollection,
}