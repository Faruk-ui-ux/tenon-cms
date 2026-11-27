import { defineArrayMember, defineField, defineType } from "sanity";

export const CATEGORIES = [
  "Sofas",
  "Chairs",
  "Tables",
  "Storage",
  "Lighting",
  "Beds",
  "Textiles",
  "Accessories",
];

const imageFields = [
  defineField({
    name: "alt",
    type: "string",
    title: "Alt text",
    description: "Short description of the photo, for screen readers.",
  }),
];

export const product = defineType({
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      description: "The last part of the page address. Click Generate.",
      type: "slug",
      options: { source: "name", maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: CATEGORIES },
      validation: (r) => r.required(),
    }),
    defineField({ name: "tagline", title: "Short tagline", type: "string" }),
    defineField({
      name: "mainImage",
      title: "Main photo",
      description: "Shown on the product card and as the first photo on the page.",
      type: "image",
      options: { hotspot: true },
      fields: imageFields,
      validation: (r) => r.required(),
    }),
    defineField({
      name: "gallery",
      title: "More photos",
      description: "Extra photos shown in the gallery on the product page.",
      type: "array",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: imageFields,
        }),
      ],
    }),
    defineField({ name: "description", title: "Description", type: "text", rows: 5 }),
    defineField({
      name: "price",
      title: "Price (EUR)",
      type: "number",
      validation: (r) => r.required().min(0),
    }),
    defineField({
      name: "oldPrice",
      title: "Old price (EUR)",
      description: "Optional. Shown crossed out next to the price.",
      type: "number",
      validation: (r) => r.min(0),
    }),
    defineField({
      name: "badge",
      title: "Badge",
      type: "string",
      options: { list: ["New", "Sale"] },
    }),
    defineField({
      name: "status",
      title: "Availability",
      type: "string",
      options: {
        list: [
          { title: "In stock", value: "in-stock" },
          { title: "Made to order", value: "made-to-order" },
          { title: "Sold out", value: "sold-out" },
        ],
        layout: "radio",
      },
      initialValue: "in-stock",
      validation: (r) => r.required(),
    }),
    defineField({ name: "width", title: "Width (cm)", type: "number" }),
    defineField({ name: "depth", title: "Depth (cm)", type: "number" }),
    defineField({ name: "height", title: "Height (cm)", type: "number" }),
    defineField({
      name: "packed",
      title: "Packed size",
      description: "For example 221 × 98 cm",
      type: "string",
    }),
    defineField({
      name: "rating",
      title: "Rating (0-5)",
      type: "number",
      validation: (r) => r.min(0).max(5),
    }),
    defineField({ name: "reviewCount", title: "Number of reviews", type: "number" }),
    defineField({
      name: "sortOrder",
      title: "Display order",
      description: "Lower numbers appear first. Leave empty to place at the end.",
      type: "number",
    }),
  ],
  orderings: [
    {
      title: "Display order",
      name: "sortOrderAsc",
      by: [{ field: "sortOrder", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "category", media: "mainImage" },
  },
});
