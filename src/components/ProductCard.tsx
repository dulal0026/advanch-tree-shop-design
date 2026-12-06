import type { Product } from "@/types/Product";

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onAddToCart: () => void;
}

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
}: ProductCardProps) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-lg">

      {/* Image Container */}
      <div className="relative grid aspect-square place-items-center overflow-hidden bg-black md:aspect-[4/3]">

        <span className="text-5xl motion-safe:group-hover:scale-110 lg:text-7xl">
          {product.icon}
        </span>

        {/* Stock Badge */}
        <span
          className={`absolute left-2 top-2 z-10 rounded-full px-2 py-1 text-xs font-semibold ${
            product.inStock
              ? "bg-green-800 text-white"
              : "bg-red-600 text-white"
          }`}
        >
          {product.inStock ? "In Stock" : "Sold Out"}
        </span>

        {/* Favorite Button */}
        <button
          type="button"
          aria-label={`Favorite ${product.name}`}
          aria-pressed={isFavorite}
          onClick={onToggleFavorite}
          className="absolute right-2 top-2 z-10 grid size-9 place-items-center rounded-full bg-white text-xl text-gray-500 shadow hover:text-red-600 aria-pressed:text-red-600"
        >
          {isFavorite ? "♥" : "♡"}
        </button>

        {/* Category Overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent px-3 pb-2 pt-8">

          <p className="truncate text-xs text-white">
            {product.category}
          </p>

        </div>

      </div>

      {/* Product Details */}
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-3 sm:p-4">

        <h2
          title={product.name}
          className="truncate font-semibold text-gray-900 group-hover:text-green-700"
        >
          {product.name}
        </h2>

        <p className="line-clamp-2 text-sm text-gray-500">
          Premium quality {product.name.toLowerCase()} suitable
          for your home garden and rooftop plantation.
        </p>

        <p className="text-xl font-bold text-green-700">
          ৳{product.price.toLocaleString("en-BD")}
        </p>

        <button
          type="button"
          disabled={!product.inStock}
          onClick={onAddToCart}
          className="mt-auto w-full rounded-lg bg-green-700 px-3 py-3 text-sm font-semibold text-white enabled:hover:bg-green-800 enabled:active:scale-95 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {product.inStock ? "Add to Cart" : "Unavailable"}
        </button>

      </div>

    </article>
  );
}