import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import type { Product } from "../backend.d";
import { SAMPLE_PRODUCTS, getProductImage } from "../data/products";
import { useGetAllProducts } from "../hooks/useQueries";

const CATEGORIES = ["All", "Tops", "Bottoms", "Outerwear", "Accessories"];

const CATEGORY_OCIDS: Record<string, string> = {
  All: "shop.all.tab",
  Tops: "shop.tops.tab",
  Bottoms: "shop.bottoms.tab",
  Outerwear: "shop.outerwear.tab",
  Accessories: "shop.accessories.tab",
};

function normalizeProducts(raw: Product[]): Product[] {
  return raw.map((p) => ({
    ...p,
    imageUrl: getProductImage(p.category),
  }));
}

export default function ShopPage() {
  const search = useSearch({ from: "/shop" });
  const navigate = useNavigate({ from: "/shop" });
  const initialCat = CATEGORIES.includes(search.category)
    ? search.category
    : "All";
  const [activeCategory, setActiveCategory] = useState(initialCat);

  const { data: rawProducts, isLoading, isError } = useGetAllProducts();

  const products =
    rawProducts && rawProducts.length > 0
      ? normalizeProducts(rawProducts)
      : SAMPLE_PRODUCTS.map((p) => ({
          ...p,
          imageUrl: getProductImage(p.category),
        }));

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  function handleCategory(cat: string) {
    setActiveCategory(cat);
    navigate({ search: { category: cat } });
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <p className="text-[10px] tracking-ultra uppercase text-muted-foreground mb-2 font-medium">
          VOLTA Studio
        </p>
        <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight">
          The Shop
        </h1>
      </motion.div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        {CATEGORIES.map((cat) => (
          <button
            type="button"
            key={cat}
            data-ocid={CATEGORY_OCIDS[cat]}
            onClick={() => handleCategory(cat)}
            className={`text-[11px] tracking-widest uppercase px-5 py-2.5 font-medium border transition-colors ${
              activeCategory === cat
                ? "bg-foreground text-background border-foreground"
                : "bg-transparent text-muted-foreground border-border hover:border-foreground hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Loading state */}
      {isLoading && (
        <div
          data-ocid="shop.loading_state"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {["a", "b", "c", "d", "e", "f", "g", "h"].map((k) => (
            <div key={k} className="space-y-3">
              <Skeleton className="aspect-[3/4] w-full" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/3" />
            </div>
          ))}
        </div>
      )}

      {/* Error state */}
      {isError && (
        <div
          data-ocid="shop.error_state"
          className="text-center py-20 text-muted-foreground"
        >
          <p className="text-sm">
            Could not load products. Showing sample collection.
          </p>
        </div>
      )}

      {/* Empty state */}
      {!isLoading && filtered.length === 0 && (
        <div
          data-ocid="shop.empty_state"
          className="text-center py-24 border border-dashed border-border"
        >
          <p className="font-display text-2xl font-bold mb-3">
            Nothing here yet
          </p>
          <p className="text-sm text-muted-foreground">
            Check back soon or explore another category.
          </p>
        </div>
      )}

      {/* Product grid */}
      {!isLoading && filtered.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((product, i) => (
            <motion.div
              key={product.id.toString()}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              data-ocid={`shop.item.${i + 1}`}
              className="group"
            >
              <div className="relative overflow-hidden bg-secondary aspect-[3/4] mb-3">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3">
                  <Badge
                    variant="secondary"
                    className="text-[9px] tracking-widest uppercase font-medium px-2 py-0.5"
                  >
                    {product.category}
                  </Badge>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground tracking-wider uppercase">
                  {product.category}
                </p>
                <h3 className="font-display text-base font-bold leading-snug">
                  {product.name}
                </h3>
                <p className="text-sm font-medium">${product.price}</p>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="w-full text-[10px] tracking-widest uppercase h-9 mt-1"
                  data-ocid={`shop.secondary_button.${i + 1}`}
                >
                  <Link to="/shop/$id" params={{ id: product.id.toString() }}>
                    View Details
                  </Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
