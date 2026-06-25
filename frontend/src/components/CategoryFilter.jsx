import React from 'react';

const CategoryFilter = ({ categories = [], activeCategory, onSelect }) => {
  return (
    <div
      className="flex gap-2 overflow-x-auto pb-2"
      style={{
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
        WebkitOverflowScrolling: 'touch',
      }}
    >
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>

      {/* All pill — always first */}
      <button
        onClick={() => onSelect(null)}
        className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 cursor-pointer ${
          activeCategory === null
            ? 'bg-gradient-to-r from-accent-start to-accent-end text-white glow-sm shadow-lg'
            : 'glass hover:glass-hover text-text-secondary hover:text-text-primary'
        }`}
      >
        All
      </button>

      {/* Category pills */}
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 cursor-pointer ${
            activeCategory === category
              ? 'bg-gradient-to-r from-accent-start to-accent-end text-white glow-sm shadow-lg'
              : 'glass hover:glass-hover text-text-secondary hover:text-text-primary'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
