import React, { useState, useEffect, useCallback } from 'react';

const ProductModal = ({ isOpen, onClose, onSubmit, product = null, categories = [] }) => {
  const isEditing = Boolean(product);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
  });

  // Re-initialize form whenever `product` changes (edit vs add)
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        description: product.description || '',
        price: product.price ?? '',
        category: product.category || '',
      });
    } else {
      setFormData({
        name: '',
        description: '',
        price: '',
        category: categories.length > 0 ? categories[0] : '',
      });
    }
  }, [product, categories]);

  // Close on Escape
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, handleKeyDown]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: parseFloat(formData.price),
    });
  };

  if (!isOpen) return null;

  const inputClasses =
    'w-full bg-dark-700 border border-glass-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-start focus:glow-sm transition-all';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="glass-strong max-w-lg w-full mx-4 rounded-2xl p-8 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title */}
        <h2 className="text-xl font-bold gradient-text mb-6">
          {isEditing ? 'Edit Product' : 'Add Product'}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label htmlFor="modal-name" className="text-sm font-medium text-text-secondary mb-1.5 block">
              Name
            </label>
            <input
              id="modal-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Product name"
              className={inputClasses}
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="modal-desc" className="text-sm font-medium text-text-secondary mb-1.5 block">
              Description
            </label>
            <textarea
              id="modal-desc"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              placeholder="Brief description…"
              className={`${inputClasses} resize-none`}
            />
          </div>

          {/* Price */}
          <div>
            <label htmlFor="modal-price" className="text-sm font-medium text-text-secondary mb-1.5 block">
              Price
            </label>
            <input
              id="modal-price"
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              step="0.01"
              min="0"
              placeholder="0.00"
              className={inputClasses}
            />
          </div>

          {/* Category */}
          <div>
            <label htmlFor="modal-cat" className="text-sm font-medium text-text-secondary mb-1.5 block">
              Category
            </label>
            <select
              id="modal-cat"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className={`${inputClasses} appearance-none cursor-pointer`}
            >
              <option value="" disabled>
                Select a category
              </option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="glass text-text-secondary rounded-xl px-6 py-3 font-medium hover:glass-hover hover:text-text-primary transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-gradient-to-r from-accent-start to-accent-end text-white rounded-xl px-6 py-3 font-medium hover:glow-md transition-all cursor-pointer"
            >
              {isEditing ? 'Save Changes' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
