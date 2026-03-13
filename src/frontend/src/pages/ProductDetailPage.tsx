import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Check, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "../backend.d";
import { SAMPLE_PRODUCTS, getProductImage } from "../data/products";
import { useGetProduct } from "../hooks/useQueries";

const SIZES = ["XS", "S", "M", "L", "XL"];

export default function ProductDetailPage() {
  const { id } = useParams({ from: "/shop/$id" });
  const [selectedSize, setSelectedSize] = useState("");
  const [added, setAdded] = useState(false);

  const numId = BigInt(id);
  const { data: rawProduct, isLoading, isError } = useGetProduct(numId);

  const fallback =
    SAMPLE_PRODUCTS.find((p) => p.id === numId) ?? SAMPLE_PRODUCTS[0];
  const rawData: Product | null = rawProduct ?? null;

  const product: Product = rawData ?? {
    ...fallback,
    imageUrl: getProductImage(fallback.category),
  };

  const imageUrl =
    product.imageUrl && product.imageUrl.length > 0
      ? product.imageUrl
      : getProductImage(product.category);

  function handleAddToBag() {
    if (!selectedSize) {
      toast.error("Please select a size.");
      return;
    }
    setAdded(true);
    toast.success(`${product.name} (${selectedSize}) added to your bag.`);
    setTimeout(() => setAdded(false), 3000);
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">
      <Link
        to="/shop"
        search={{ category: "All" }}
        data-ocid="product.back.link"
        className="inline-flex items-center gap-2 text-[11px] tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors mb-10"
      >
        <ArrowLeft size={13} />
        Back to Shop
      </Link>

      {isLoading ? (
        <div
          data-ocid="product.loading_state"
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          <Skeleton className="aspect-[3/4] w-full" />
          <div className="space-y-5 pt-4">
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/5" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      ) : isError ? (
        <div data-ocid="product.error_state" className="text-center py-20">
          <p className="font-display text-2xl mb-3">Product not found</p>
          <p className="text-muted-foreground text-sm mb-6">
            This item may no longer be available.
          </p>
          <Button
            asChild
            variant="outline"
            className="text-[11px] tracking-widest uppercase"
          >
            <Link to="/shop" search={{ category: "All" }}>
              Browse All Products
            </Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative bg-secondary overflow-hidden aspect-[3/4]"
          >
            <img
              src={imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col justify-center py-4"
          >
            <Badge
              variant="secondary"
              className="w-fit text-[9px] tracking-widest uppercase mb-5"
            >
              {product.category}
            </Badge>

            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 leading-none">
              {product.name}
            </h1>

            <p className="text-2xl font-semibold mb-6">${product.price}</p>

            <p className="text-sm text-muted-foreground leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="mb-8">
              <p className="text-[10px] tracking-widest uppercase font-medium mb-3 text-muted-foreground">
                Select Size
              </p>
              <div className="flex gap-2 flex-wrap">
                {SIZES.map((size) => (
                  <button
                    type="button"
                    key={size}
                    data-ocid={`product.size.${size.toLowerCase()}.toggle`}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 text-xs tracking-wider uppercase font-medium border transition-colors ${
                      selectedSize === size
                        ? "bg-foreground text-background border-foreground"
                        : "bg-transparent text-foreground border-border hover:border-foreground"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {selectedSize && (
                <p className="text-xs text-muted-foreground mt-2">
                  Size {selectedSize} selected
                </p>
              )}
            </div>

            <Button
              size="lg"
              className="w-full md:w-auto text-[11px] tracking-widest uppercase h-14 px-10 gap-2"
              onClick={handleAddToBag}
              data-ocid="product.add.primary_button"
              disabled={added}
            >
              {added ? (
                <>
                  <Check size={14} /> Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag size={14} /> Add to Bag
                </>
              )}
            </Button>

            {added && (
              <p
                data-ocid="product.success.success_state"
                className="text-xs text-muted-foreground mt-3 text-center"
              >
                {product.name} added to your bag.
              </p>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}
