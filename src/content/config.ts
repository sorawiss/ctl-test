import { defineCollection, z } from "astro:content";


const productCollection = defineCollection({
    type: "content",
    schema: z.object({
        productName: z.string(),
        uniqueSellingPoint: z.string(),
        brand: z.string(),
        location: z.string(),
        pricePerUnit: z.number(),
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
        heroImage: z.string(),
        thumbnail: z.string(),
        sections: z.array(
            z.object({
                _template: z.string(),
                body: z.string(),
                imageSrc: z.string(),
                imageAlt: z.string(),
                align: z.enum(["left", "right"]),
            })
        ),
    })
})


// About collection
const aboutCollection = defineCollection({
    type: "content",
    schema: z.object({
        title: z.string(),
        sections: z.array(
            z.object({
                _template: z.string(),
                imageSrc: z.string(),
                imageAlt: z.string(),
                align: z.enum(["left", "right"]),
                body: z.string(),
            })
        ),
    })
})


export const collections = {
    products: productCollection,
    blog: blogCollection,
    about: aboutCollection
}