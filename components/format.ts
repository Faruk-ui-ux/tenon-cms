export const formatPrice = (value: number) => `€${value.toLocaleString("en-US")}`;

export const STATUS_LABEL: Record<string, string> = {
  "in-stock": "In stock",
  "made-to-order": "Made to order",
  "sold-out": "Sold out",
};
