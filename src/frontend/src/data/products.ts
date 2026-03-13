export interface LocalProduct {
  id: bigint;
  name: string;
  category: string;
  price: number;
  description: string;
  imageUrl: string;
}

export const SAMPLE_PRODUCTS: LocalProduct[] = [
  {
    id: 1n,
    name: "Linen Boxy Tee",
    category: "Tops",
    price: 89,
    description:
      "Effortlessly relaxed in enzyme-washed linen. An oversized silhouette with drop shoulders and a raw-edge hem designed to soften with every wash. Available in natural, bone, and slate.",
    imageUrl: "",
  },
  {
    id: 2n,
    name: "Silk Cowl Top",
    category: "Tops",
    price: 165,
    description:
      "Bias-cut in 100% Mulberry silk with a fluid cowl neckline and asymmetric hem. Lustrous and lightweight, this piece moves with the body in a way that feels effortless.",
    imageUrl: "",
  },
  {
    id: 3n,
    name: "Wide-Leg Wool Trousers",
    category: "Bottoms",
    price: 285,
    description:
      "Tailored in a mid-weight Italian wool blend with a wide-leg silhouette and high-rise waist. Front pleats and side pockets finished with a satin lining at the seat.",
    imageUrl: "",
  },
  {
    id: 4n,
    name: "Stonewashed Linen Pants",
    category: "Bottoms",
    price: 195,
    description:
      "Breathable stonewashed linen in a relaxed straight fit. Elastic waistband with a drawstring tie. Designed for effortless wear from morning through evening.",
    imageUrl: "",
  },
  {
    id: 5n,
    name: "Double-Faced Wool Overcoat",
    category: "Outerwear",
    price: 595,
    description:
      "A refined silhouette in double-faced camel wool. Peak lapels, welt pockets, and a clean-button single-breast closure. The definition of enduring style. Dry clean only.",
    imageUrl: "",
  },
  {
    id: 6n,
    name: "Waxed Canvas Field Jacket",
    category: "Outerwear",
    price: 345,
    description:
      "Waxed cotton canvas construction with a relaxed utility-inspired form. Four flap pockets, adjustable cuffs, and a tonal lining. Made to layer and last seasons.",
    imageUrl: "",
  },
  {
    id: 7n,
    name: "Cognac Leather Tote",
    category: "Accessories",
    price: 420,
    description:
      "Full-grain vegetable-tanned leather with burnished edges. A spacious interior with a zip compartment and suede lining. Develops a beautiful patina over years of wear.",
    imageUrl: "",
  },
  {
    id: 8n,
    name: "Woven Crossbody Bag",
    category: "Accessories",
    price: 175,
    description:
      "Hand-woven in a textured diamond pattern with fine-grained leather straps and hardware. Compact form with an interior zip pocket and an adjustable shoulder strap.",
    imageUrl: "",
  },
];

export function getProductImage(category: string): string {
  switch (category) {
    case "Tops":
      return "/assets/generated/product-tshirt.dim_600x700.jpg";
    case "Bottoms":
      return "/assets/generated/product-trousers.dim_600x700.jpg";
    case "Outerwear":
      return "/assets/generated/product-overcoat.dim_600x700.jpg";
    case "Accessories":
      return "/assets/generated/product-bag.dim_600x700.jpg";
    default:
      return "/assets/generated/product-tshirt.dim_600x700.jpg";
  }
}
