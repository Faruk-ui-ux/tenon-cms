import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const img = (file, alt) => ({
  _type: "image",
  _sanityAsset: `image@${pathToFileURL(path.join(here, "..", "public", "images", file)).href}`,
  alt,
});
const items = (prefix, list) => list.map((item, i) => ({ _key: `${prefix}-${i + 1}`, ...item }));

const doc = {
  _id: "homePage",
  _type: "homePage",
  heroTitle: "Furniture made to the millimetre",
  heroText: "Solid oak, hand-cut joints and every dimension published before you buy.",
  heroCta: "Discover our collection",
  heroImage: img("x1.jpg", "Dark panelled living room, cream sectional, pendant lamps"),
  tiles: items("tile", [
    { title: "Sofas", text: "Comfort that lasts", category: "Sofas" },
    { title: "Tables", text: "Solid oak, no veneer", category: "Tables" },
    { title: "Storage", text: "Measured to fit", category: "Storage" },
  ]),
  collectionTitle: "The collection",
  collectionText: "Built in our workshop, one piece at a time.",
  promises: items("promise", [
    { title: "10 years", text: "Guarantee on every joint we cut — repairs done in the same workshop." },
    { title: "Two people", text: "Carried into the room you want it in, packaging taken away again." },
    { title: "Every mm", text: "Width, depth, height and packed size published before you buy." },
  ]),
  promoBadge: "−20%",
  promoEyebrow: "September run",
  promoTitle: "Autumn batch",
  promoText:
    "Fourteen sofas came off the bench this month at twenty percent off. See the list before it goes public.",
  promoButton: "See the sofas",
  promoLink: "/?category=Sofas#collection",
  promoImage: img("x2.jpg", "Warm plaster room with a cream sofa"),
  servicesEyebrow: "What we do",
  servicesTitle: "Looked after, end to end",
  servicesText:
    "Four things we do around the furniture itself — all of them included, none of them upsold.",
  services: items("service", [
    {
      title: "Personal consultation",
      text: "Send us a floor plan and we mark up what fits, with swatches, at no cost.",
    },
    {
      title: "Room planning",
      text: "A drawn layout for the whole room, credited back against your order.",
    },
    {
      title: "Finished by hand",
      text: "Four coats of hardwax oil, cut back between each, on one floor in Sarajevo.",
    },
    {
      title: "Delivery and installation",
      text: "Two people, into the room you want it in, packaging taken away with them.",
    },
  ]),
  reviewsEyebrow: "In their rooms",
  reviewsTitle: "Six hundred rooms, so far",
  reviews: items("review", [
    {
      quote:
        "Measured the doorway with their calculator, ordered, and it went through with two centimetres spare. First time that has ever happened.",
      meta: "Lejla M. · Hollis 3-Seater",
    },
    {
      quote: "Three years in and the table has not moved a millimetre. The seam is still invisible.",
      meta: "Tomas R. · Ferrow Dining Table",
    },
    {
      quote: "They sent swatches before I asked twice. The olive is better in person than on screen.",
      meta: "Amina S. · Marlow Armchair",
    },
    {
      quote:
        "Two people carried it up four flights, unwrapped it, and took every scrap of cardboard back down with them.",
      meta: "Nedim K. · Bracken Sideboard",
    },
    {
      quote: "I asked for the shelves 4 cm shallower and nobody argued. It fits the alcove exactly.",
      meta: "Sara B. · Rook Bookshelf",
    },
    {
      quote: "Bought one chair to test them. Came back three weeks later for the other five.",
      meta: "Elena V. · Pell Dining Chair",
    },
  ]),
  workshopEyebrow: "The workshop",
  workshopTitle: "Nine people, one floor, no shortcuts",
  workshopText:
    "Mortise and tenon, cut by hand and dry-fitted before anything is glued. It is slower. It is also why a TENON frame carries a ten-year warranty.",
  workshopImage: img("x3.jpg", "Dark workshop, hands planing oak"),
};

fs.writeFileSync(path.join(here, "..", "seed", "home.ndjson"), JSON.stringify(doc) + "\n");
console.log("Wrote seed/home.ndjson");
