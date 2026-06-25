import React from "react";

const ProductCard = ({ product, onEdit, index = 0 }) => {
  const formattedPrice = `$${Number(product.price).toFixed(2)}`;

  const formattedDate = new Date(product.createdAt ?? product.created_at ?? Date.now()).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div
      className="group glass rounded-2xl p-5 relative flex flex-col gap-3 transition-all duration-300 hover:glow-md hover:-translate-y-1 animate-fade-in-up cursor-default"
      style={{ animationDelay: `${index * 50}ms`, animationFillMode: "backwards" }}
    >
      {/* Edit button – top-right, visible on hover */}
      <button
        type="button"
        onClick={() => onEdit?.(product)}
        className="absolute top-3 right-3 p-2 rounded-xl glass opacity-0 group-hover:opacity-100 transition-all duration-200 hover:glow-sm hover:scale-110 text-text-muted hover:text-accent-end"
        aria-label="Edit product"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
        </svg>
      </button>

      {/* Category pill */}
      <div className="flex items-center">
        <span className="bg-gradient-to-r from-accent-start/20 to-accent-end/20 text-accent-end rounded-full px-3 py-0.5 text-xs font-medium tracking-wide">
          {product.category}
        </span>
      </div>

      {/* Product name */}
      <h3 className="text-lg font-bold text-text-primary leading-snug pr-8">
        {product.name}
      </h3>

      {/* Price */}
      <span className="text-2xl font-extrabold gradient-text tracking-tight">
        {formattedPrice}
      </span>

      {/* Description */}
      <p className="text-sm text-text-muted leading-relaxed line-clamp-2 min-h-[2.5rem]">
        {product.description}
      </p>

      {/* Divider */}
      <div className="border-t border-glass-border mt-auto" />

      {/* Date */}
      <span className="text-xs text-text-muted flex items-center gap-1.5">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-50"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        {formattedDate}
      </span>
    </div>
  );
};

export default ProductCard;
