import React from "react";

const typeConfig = {
  success: {
    color: "bg-success",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-success">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  },
  error: {
    color: "bg-error",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-error">
        <circle cx="12" cy="12" r="10" />
        <line x1="15" y1="9" x2="9" y2="15" />
        <line x1="9" y1="9" x2="15" y2="15" />
      </svg>
    ),
  },
  info: {
    color: "bg-blue-500",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-400">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    ),
  },
};

const Toast = ({ toasts = [], removeToast }) => {
  if (!toasts.length) return null;

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-3 pointer-events-none">
      {toasts.map((toast) => {
        const config = typeConfig[toast.type] || typeConfig.info;

        return (
          <div
            key={toast.id}
            className="glass-strong rounded-xl px-5 py-3 flex items-center gap-3 shadow-2xl animate-slide-in-right pointer-events-auto min-w-[280px] max-w-sm"
          >
            {/* Colored dot + icon */}
            <span className="flex-shrink-0 relative flex items-center justify-center">
              <span className={`absolute inset-0 rounded-full ${config.color} opacity-20 scale-150`} />
              {config.icon}
            </span>

            {/* Message */}
            <span className="text-sm text-text-primary flex-1 leading-snug">
              {toast.message}
            </span>

            {/* Close button */}
            <button
              type="button"
              onClick={() => removeToast?.(toast.id)}
              className="flex-shrink-0 p-1 rounded-lg text-text-muted hover:text-text-primary hover:bg-white/5 transition-colors duration-150"
              aria-label="Close notification"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Toast;
