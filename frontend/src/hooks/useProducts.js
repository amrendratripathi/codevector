import { useState, useCallback, useRef } from 'react';
import { fetchProducts as apiFetchProducts } from '../api';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(false);

  const paginationRef = useRef({
    snapshotId: null,
    cursor: null,
    category: null,
  });

  const loadProducts = useCallback(async (category = null, reset = true) => {
    try {
      if (reset) {
        setLoading(true);
        setProducts([]);
        paginationRef.current = { snapshotId: null, cursor: null, category };
      } else {
        setLoadingMore(true);
      }
      setError(null);

      const { snapshotId, cursor } = paginationRef.current;

      const response = await apiFetchProducts({
        snapshotId: reset ? undefined : snapshotId,
        cursor: reset ? undefined : cursor,
        limit: 20,
        category,
      });

      const { data, pagination } = response;

      paginationRef.current = {
        snapshotId: pagination.snapshot_id,
        cursor: pagination.next_cursor,
        category,
      };

      setProducts((prev) => (reset ? data : [...prev, ...data]));
      setHasMore(pagination.has_more);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  const loadMore = useCallback(() => {
    const { category } = paginationRef.current;
    loadProducts(category, false);
  }, [loadProducts]);

  const addProductToList = useCallback((product) => {
    setProducts((prev) => [product, ...prev]);
  }, []);

  const updateProductInList = useCallback((updatedProduct) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  }, []);

  return {
    products,
    loading,
    loadingMore,
    error,
    hasMore,
    loadProducts,
    loadMore,
    addProductToList,
    updateProductInList,
  };
}
