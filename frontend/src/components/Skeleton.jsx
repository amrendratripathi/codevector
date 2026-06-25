import React from "react";

const SkeletonBlock = ({ className = "" }) => (
  <div className={`bg-white/5 animate-shimmer rounded-lg ${className}`} />
);

const Skeleton = ({ count = 8 }) => {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className="glass rounded-2xl p-5 flex flex-col gap-3 animate-fade-in"
          style={{ animationDelay: `${i * 40}ms`, animationFillMode: "backwards" }}
        >
          {/* Category badge placeholder */}
          <SkeletonBlock className="h-5 w-20 rounded-full" />

          {/* Title placeholder */}
          <SkeletonBlock className="h-5 w-3/4" />

          {/* Price placeholder */}
          <SkeletonBlock className="h-7 w-24" />

          {/* Description line 1 */}
          <SkeletonBlock className="h-4 w-full" />

          {/* Description line 2 */}
          <SkeletonBlock className="h-4 w-2/3" />

          {/* Divider */}
          <div className="border-t border-glass-border mt-auto" />

          {/* Date placeholder */}
          <SkeletonBlock className="h-3 w-28" />
        </div>
      ))}
    </>
  );
};

export default Skeleton;
