import { defineConfig } from "tinacms";

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,

  // Get this from tina.io
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  // Get this from tina.io
  token: process.env.TINA_TOKEN,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "",
      publicFolder: "public",
    },
  },
  // See docs on content modeling for more info on how to setup new content models: https://tina.io/docs/schema/
  schema: {
    collections: [
      // {
      //   name: "post",
      //   label: "Posts",
      //   path: "content/posts",
      //   fields: [
      //     {
      //       type: "string",
      //       name: "title",
      //       label: "Title",
      //       isTitle: true,
      //       required: true,
      //     },
      //     {
      //       type: "rich-text",
      //       name: "body",
      //       label: "Body",
      //       isBody: true,
      //     },
      //   ],
      // },


      // Products
      //--------------------------------
      {
        name: "products",
        label: "Products",
        path: "src/content/products",
        format: "md",
        fields: [
          { type: "string", name: "productName", label: "Product Name", required: true, isTitle: true },
          { type: "string", name: "uniqueSellingPoint", label: "Unique Selling Point", required: true },
          { type: "string", name: "brand", label: "Brand", required: true },
          { type: "string", name: "location", label: "Location", required: true },
          { type: "number", name: "pricePerUnit", label: "Price Per Unit", required: true },
          { type: "number", name: "minimumOrderQty", label: "Minimum Order Quantity", required: true },
          {
            type: "string", list: true, name: "certifications", label: "Certifications", required: true, options: [
              { value: "FDA", label: "FDA" },
              { value: "HALAL", label: "HALAL" },
              { value: "GMP", label: "GMP" },
              { value: "HACCP", label: "HACCP" },
              { value: "OTOP", label: "OTOP" },
              { value: "THAI SELECT", label: "THAI SELECT" }
            ]
          },
          { type: "string", list: true, name: "awards", label: "Awards" },
          { type: "image", list: true, name: "image", label: "Images" },
          { type: "string", name: "description", label: "Description", required: false },
          { type: "string", list: true, name: "socialMedia", label: "Social Media" },
          { type: "rich-text", name: "content", label: "Content", isBody: true },
        ],
      },


      // About
      //--------------------------------
      {
        name: "about",
        label: "About",
        path: "src/content/about",
        format: "md",
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          { type: "string", name: "title", label: "Title", isTitle: true, required: true },
          {
            type: "object",
            name: "sections",
            label: "Sections",
            list: true,
            templates: [
              {
                name: "aboutSection",
                label: "About Section",
                fields: [
                  { type: "image", name: "imageSrc", label: "Image", required: true },
                  { type: "string", name: "imageAlt", label: "Alt", required: true },
                  {
                    type: "string", name: "align", label: "Image Position", options: [
                      { value: "left", label: "Left" },
                      { value: "right", label: "Right" },
                    ]
                  },
                  { type: "rich-text", name: "body", label: "Body", isBody: true },
                ],
              },
            ],
          },
        ],
      },


      // Blog
      //--------------------------------
      {
        name: "blog",
        label: "Blog",
        path: "src/content/blog",
        format: "md",
        fields: [
          { type: "string", name: "title", label: "Title", isTitle: true, required: true },
          { type: "image", name: "heroImage", label: "Hero Image", required: true },
          { type: "image", name: "thumbnail", label: "Thumbnail", required: true },
          {
            type: "object", name: "sections", label: "Sections", list: true,
            templates: [
              {
                name: "textMedia",
                label: "Text & Media",
                fields: [
                  {
                    type: "rich-text",
                    name: "body",
                    label: "Body",
                  },
                  {
                    type: "image",
                    name: "imageSrc",
                    label: "Image",
                    required: true,
                  },
                  {
                    type: "string",
                    name: "imageAlt",
                    label: "Alt",
                    required: true,
                  },
                  {
                    type: "string",
                    name: "align",
                    label: "Image Position",
                    required: true,
                    options: [
                      { value: "left", label: "Left" },
                      { value: "right", label: "Right" },
                    ],
                  },
                ],
              },
            ]
          }
        ]
      }
    ],
  },
  search: {
    tina: {
      indexerToken: process.env.TINA_SEARCH_TOKEN,
      stopwordLanguages: ['eng'],
    },
    indexBatchSize: 100,
    maxSearchIndexFieldLength: 100,
  }
});
