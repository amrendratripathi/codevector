const API_BASE = 'https://codevector-vjzb.onrender.com/api';

export async function fetchProducts({ snapshotId, cursor, limit = 20, category } = {}) {
  const params = new URLSearchParams();
  if (snapshotId) params.set('snapshot_id', snapshotId);
  if (cursor) params.set('cursor', cursor);
  if (limit) params.set('limit', limit);
  if (category) params.set('category', category);

  const res = await fetch(`${API_BASE}/products?${params.toString()}`);
  if (!res.ok) throw new Error(`Failed to fetch products: ${res.statusText}`);
  return res.json();
}

export async function fetchCategories() {
  const res = await fetch(`${API_BASE}/categories`);
  if (!res.ok) throw new Error(`Failed to fetch categories: ${res.statusText}`);
  return res.json();
}

export async function createProduct({ name, description, price, category }) {
  const res = await fetch(`${API_BASE}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, description, price: parseFloat(price), category }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Failed to create product: ${res.statusText}`);
  }
  return res.json();
}

export async function updateProduct(id, { name, description, price, category }) {
  const res = await fetch(`${API_BASE}/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: name || undefined,
      description: description || undefined,
      price: price ? parseFloat(price) : undefined,
      category: category || undefined,
    }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Failed to update product: ${res.statusText}`);
  }
  return res.json();
}
