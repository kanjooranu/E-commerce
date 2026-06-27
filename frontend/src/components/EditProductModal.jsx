import { useState, useEffect } from 'react';
import ProductFormFields, { buildProductPayload } from './ProductFormFields';

export default function EditProductModal({ open, onClose, products = [], onSave }) {
  const [selectedId, setSelectedId] = useState('');
  const [form, setForm] = useState({
    productName: '',
    price: '',
    discountEnabled: false,
    discountPercent: 0,
    starRating: 5,
    imageUrl: '',
    tags: '',
    description: '',
  });

  const loadProduct = (id) => {
    const product = products.find((item) => item._id === id);
    if (!product) return;

    const avgRating = product.ratings?.length
      ? Math.round(product.ratings.reduce((a, b) => a + b, 0) / product.ratings.length)
      : 5;

    setSelectedId(product._id);
    setForm({
      productName: product.name || '',
      price: product.price ?? '',
      discountEnabled: (product.discountPercent || 0) > 0,
      discountPercent: product.discountPercent || 0,
      starRating: avgRating,
      imageUrl: product.image || '',
      tags: Array.isArray(product.tags) ? product.tags.join(', ') : '',
      description: product.description || '',
    });
  };

  useEffect(() => {
    if (open && products.length) loadProduct(products[0]._id);
  }, [open, products]);

  if (!open || !products.length) return null;

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const handleSave = () => {
    if (!form.productName || !form.price || !form.imageUrl || !form.tags.trim()) {
      alert('Please fill all required fields');
      return;
    }

    onSave(selectedId, buildProductPayload(form));
  };

  return (
    <>
      <div className="modal-overlay" onClick={onClose} />
      <div className="modal-panel modal-panel-form" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" type="button" onClick={onClose}>×</button>
        <div className="modal-content">
          <h2>Edit Product</h2>

          <label className="form-field">
            <span className="form-label">Select Product</span>
            <select
              className="form-select"
              value={selectedId}
              onChange={(e) => loadProduct(e.target.value)}
            >
              {products.map((product) => (
                <option key={product._id} value={product._id}>
                  {product.name}
                </option>
              ))}
            </select>
          </label>

          <ProductFormFields
            productName={form.productName}
            onProductNameChange={(v) => update('productName', v)}
            price={form.price}
            onPriceChange={(v) => update('price', v)}
            discountEnabled={form.discountEnabled}
            onDiscountEnabledChange={(v) => update('discountEnabled', v)}
            discountPercent={form.discountPercent}
            onDiscountPercentChange={(v) => update('discountPercent', v)}
            starRating={form.starRating}
            onStarRatingChange={(v) => update('starRating', v)}
            imageUrl={form.imageUrl}
            onImageUrlChange={(v) => update('imageUrl', v)}
            tags={form.tags}
            onTagsChange={(v) => update('tags', v)}
            description={form.description}
            onDescriptionChange={(v) => update('description', v)}
          />

          <div className="modal-form-actions">
            <button className="btn btn-primary" type="button" onClick={handleSave}>
              Update Product
            </button>
            <button className="btn btn-ghost" type="button" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
