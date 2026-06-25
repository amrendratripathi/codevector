import React from 'react';

const Header = ({ onAddProduct, productCount = 0 }) => {
  return (
    <header className="sticky top-0 z-40 glass-strong border-b border-glass-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Left — Branding */}
        <div className="flex items-center gap-3">
          {/* Cube / box icon */}
          <div className="relative">
            <svg
              width="36"
              height="36"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-lg"
            >
              <defs>
                <linearGradient id="cube-grad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                  <stop stopColor="var(--color-accent-start)" />
                  <stop offset="1" stopColor="var(--color-accent-end)" />
                </linearGradient>
              </defs>
              {/* Top face */}
              <path d="M18 4L32 12V13L18 21L4 13V12L18 4Z" fill="url(#cube-grad)" opacity="0.9" />
              {/* Left face */}
              <path d="M4 13L18 21V32L4 24V13Z" fill="url(#cube-grad)" opacity="0.6" />
              {/* Right face */}
              <path d="M32 13L18 21V32L32 24V13Z" fill="url(#cube-grad)" opacity="0.75" />
            </svg>
          </div>

          <div>
            <h1 className="text-2xl font-bold gradient-text leading-tight">CodeVector</h1>
            <p className="text-sm text-text-muted leading-none mt-0.5">Product Browser</p>
          </div>
        </div>

        {/* Right — Count badge + Add button */}
        <div className="flex items-center gap-4">
          {/* Product count badge */}
          <span className="text-sm text-text-secondary hidden sm:inline-flex items-center gap-1.5">
            <svg
              className="w-4 h-4 text-text-muted"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
              />
            </svg>
            <span className="font-medium">{productCount}</span> products
          </span>

          {/* Add Product button */}
          <button
            onClick={onAddProduct}
            className="flex items-center gap-2 bg-gradient-to-r from-accent-start to-accent-end text-white rounded-xl px-5 py-2.5 font-medium hover:glow-md hover:scale-[1.02] transition-all duration-300 cursor-pointer shadow-lg"
          >
            {/* Plus icon */}
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            <span className="hidden sm:inline">Add Product</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
