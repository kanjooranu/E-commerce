import { useState, useEffect } from 'react';
import ProductFormFields, { buildProductPayload } from './ProductFormFields';

const emptyForm = {
  productName: '',
  price: '',
  discountEnabled: false,
  discountPercent: 0,
  starRating: 5,
  imageUrl: '',
  tags: '',
  description: '',
};

export default function AddProductModal({ open, onClose, onSave }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (open) setForm(emptyForm);
  }, [open]);

  if (!open) return null;

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const handleSave = () => {
    if (!form.productName || !form.price || !form.imageUrl || !form.tags.trim()) {
      alert('Please fill all required fields');
      return;
    }

    onSave(buildProductPayload(form));
  };

  return (
    <>
      <div className="modal-overlay" onClick={onClose} />
      <div className="modal-panel modal-panel-form" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" type="button" onClick={onClose}>×</button>
        <div className="modal-content">
          <h2>Add Product</h2>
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
              Save Product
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
