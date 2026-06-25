import { useState, useEffect, useCallback } from 'react';
import { fetchCategories, createProduct, updateProduct } from './api';
import { useProducts } from './hooks/useProducts';
import { useToast } from './hooks/useToast';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import ProductCard from './components/ProductCard';
import Skeleton from './components/Skeleton';
import ProductModal from './components/ProductModal';
import Toast from './components/Toast';

export default function App() {
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const { toasts, addToast, removeToast } = useToast();

  const {
    products,
    loading,
    loadingMore,
    error,
    hasMore,
    loadProducts,
    loadMore,
    addProductToList,
    updateProductInList,
  } = useProducts();

  // Load categories on mount
  useEffect(() => {
    fetchCategories()
      .then((res) => setCategories(res.data))
      .catch((err) => addToast(err.message, 'error'));
  }, [addToast]);

  // Load products when category changes
  useEffect(() => {
    loadProducts(activeCategory, true);
  }, [activeCategory, loadProducts]);

  const handleCategorySelect = useCallback((category) => {
    setActiveCategory(category);
  }, []);

  const handleAddProduct = useCallback(() => {
    setEditingProduct(null);
    setModalOpen(true);
  }, []);

  const handleEditProduct = useCallback((product) => {
    setEditingProduct(product);
    setModalOpen(true);
  }, []);

  const handleModalClose = useCallback(() => {
    setModalOpen(false);
    setEditingProduct(null);
  }, []);

  const handleModalSubmit = useCallback(
    async (formData) => {
      try {
        if (editingProduct) {
          const res = await updateProduct(editingProduct.id, formData);
          updateProductInList(res.data);
          addToast('Product updated successfully!', 'success');
        } else {
          const res = await createProduct(formData);
          addProductToList(res.data);
          addToast('Product created successfully!', 'success');
          // Refresh categories in case a new one was added
          fetchCategories()
            .then((r) => setCategories(r.data))
            .catch(() => {});
        }
        handleModalClose();
      } catch (err) {
        addToast(err.message, 'error');
      }
    },
    [editingProduct, updateProductInList, addProductToList, addToast, handleModalClose]
  );

  return (
    <div className="min-h-screen bg-dark-950">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent-start/5 rounded-full blur-[100px]" />
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-accent-end/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent-mid/5 rounded-full blur-[100px]" />
      </div>

      <Header onAddProduct={handleAddProduct} productCount={products.length} />

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        {/* Category Filter */}
        <section className="mb-8">
          <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-3">
            Filter by Category
          </h2>
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onSelect={handleCategorySelect}
          />
        </section>

        {/* Error */}
        {error && (
          <div className="glass rounded-2xl p-6 mb-8 border-error/30 text-center animate-fade-in">
            <p className="text-error font-medium">⚠ {error}</p>
            <button
              onClick={() => loadProducts(activeCategory, true)}
              className="mt-3 text-sm text-accent-end hover:text-accent-start transition-colors"
            >
              Try again
            </button>
          </div>
        )}

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            <Skeleton count={12} />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24 animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl glass mb-6">
              <svg className="w-10 h-10 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-text-secondary mb-2">No products found</h3>
            <p className="text-text-muted mb-6">
              {activeCategory
                ? `No products in "${activeCategory}" category.`
                : 'Get started by adding your first product.'}
            </p>
            <button
              onClick={handleAddProduct}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-accent-start to-accent-end text-white rounded-xl px-6 py-3 font-medium hover:glow-md hover:scale-[1.02] transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Add Product
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onEdit={handleEditProduct}
                  index={index}
                />
              ))}
            </div>

            {/* Load More */}
            {hasMore && (
              <div className="flex justify-center mt-10">
                <button
                  onClick={loadMore}
                  disabled={loadingMore}
                  className="group inline-flex items-center gap-3 glass-strong rounded-2xl px-8 py-4 font-medium text-text-primary hover:glow-md hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loadingMore ? (
                    <>
                      <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Loading...
                    </>
                  ) : (
                    <>
                      Load More
                      <svg className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Loading more skeleton */}
            {loadingMore && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-5">
                <Skeleton count={4} />
              </div>
            )}
          </>
        )}
      </main>

      {/* Product Modal */}
      <ProductModal
        isOpen={modalOpen}
        onClose={handleModalClose}
        onSubmit={handleModalSubmit}
        product={editingProduct}
        categories={categories}
      />

      {/* Toast Notifications */}
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
