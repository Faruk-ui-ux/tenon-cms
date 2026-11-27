import { defineArrayMember, defineField, defineType } from "sanity";
import { CATEGORIES } from "./product";

const text = (name: string, title: string, description?: string, rows?: number) =>
  defineField({ name, title, description, type: rows ? "text" : "string", rows });

const image = (name: string, title: string, group: string) =>
  defineField({
    name,
    title,
    group,
    type: "image",
    options: { hotspot: true },
    fields: [defineField({ name: "alt", type: "string", title: "Alt text" })],
  });

const inGroup = (group: string, field: ReturnType<typeof defineField>) => ({ ...field, group });

export const homePage = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "collection", title: "Collection" },
    { name: "promises", title: "Promises" },
    { name: "promo", title: "Promo" },
    { name: "services", title: "Services" },
    { name: "reviews", title: "Reviews" },
    { name: "workshop", title: "Workshop" },
  ],
  fields: [
    inGroup("hero", text("heroTitle", "Title")),
    inGroup("hero", text("heroText", "Text", undefined, 3)),
    inGroup("hero", text("heroCta", "Button text")),
    image("heroImage", "Background photo", "hero"),
    defineField({
      name: "tiles",
      title: "Category tiles",
      description: "Three links shown at the bottom of the hero.",
      group: "hero",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "text", title: "Short text", type: "string" }),
            defineField({
              name: "category",
              title: "Links to category",
              type: "string",
              options: { list: CATEGORIES },
            }),
          ],
          preview: { select: { title: "title", subtitle: "text" } },
        }),
      ],
    }),

    inGroup("collection", text("collectionTitle", "Title")),
    inGroup("collection", text("collectionText", "Text")),

    defineField({
      name: "promises",
      title: "Promise cards",
      group: "promises",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "text", title: "Text", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "title", subtitle: "text" } },
        }),
      ],
    }),

    inGroup("promo", text("promoBadge", "Badge", "For example −20%")),
    inGroup("promo", text("promoEyebrow", "Small label")),
    inGroup("promo", text("promoTitle", "Title")),
    inGroup("promo", text("promoText", "Text", undefined, 3)),
    inGroup("promo", text("promoButton", "Button text")),
    inGroup(
      "promo",
      text("promoLink", "Button link", "For example /?category=Sofas#collection"),
    ),
    image("promoImage", "Photo", "promo"),

    inGroup("services", text("servicesEyebrow", "Small label")),
    inGroup("services", text("servicesTitle", "Title")),
    inGroup("services", text("servicesText", "Text", undefined, 2)),
    defineField({
      name: "services",
      title: "Services",
      group: "services",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "text", title: "Text", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "title", subtitle: "text" } },
        }),
      ],
    }),

    inGroup("reviews", text("reviewsEyebrow", "Small label")),
    inGroup("reviews", text("reviewsTitle", "Title")),
    defineField({
      name: "reviews",
      title: "Customer quotes",
      group: "reviews",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "quote", title: "Quote", type: "text", rows: 3 }),
            defineField({
              name: "meta",
              title: "Who and what",
              description: "For example Lejla M. · Hollis 3-Seater",
              type: "string",
            }),
          ],
          preview: { select: { title: "meta", subtitle: "quote" } },
        }),
      ],
    }),

    inGroup("workshop", text("workshopEyebrow", "Small label")),
    inGroup("workshop", text("workshopTitle", "Title")),
    inGroup("workshop", text("workshopText", "Text", undefined, 3)),
    image("workshopImage", "Background photo", "workshop"),
  ],
  preview: { prepare: () => ({ title: "Home page" }) },
});
