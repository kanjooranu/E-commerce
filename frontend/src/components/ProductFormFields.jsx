import StarRatingInput from './StarRatingInput';

export default function ProductFormFields({
  productName,
  onProductNameChange,
  price,
  onPriceChange,
  discountEnabled,
  onDiscountEnabledChange,
  discountPercent,
  onDiscountPercentChange,
  starRating,
  onStarRatingChange,
  imageUrl,
  onImageUrlChange,
  tags,
  onTagsChange,
  description,
  onDescriptionChange,
}) {
  return (
    <div className="product-form-fields">
      <label className="form-field">
        <span className="form-label">
          Product Name <span className="required">*</span>
        </span>
        <input
          type="text"
          value={productName}
          onChange={(e) => onProductNameChange(e.target.value)}
          placeholder="Enter product name"
        />
      </label>

      <label className="form-field">
        <span className="form-label">
          Price <span className="required">*</span>
        </span>
        <input
          type="number"
          min="0"
          step="0.01"
          value={price}
          onChange={(e) => onPriceChange(e.target.value)}
          placeholder="0.00"
        />
      </label>

      <div className="form-field form-field-row">
        <span className="form-label">Discount</span>
        <label className="toggle-switch">
          <input
            type="checkbox"
            checked={discountEnabled}
            onChange={(e) => onDiscountEnabledChange(e.target.checked)}
          />
          <span className="toggle-slider" />
        </label>
      </div>

      {discountEnabled && (
        <label className="form-field">
          <span className="form-label">Discount (%)</span>
          <input
            type="number"
            min="0"
            max="100"
            value={discountPercent}
            onChange={(e) => onDiscountPercentChange(e.target.value)}
            placeholder="0"
          />
        </label>
      )}

      <StarRatingInput value={starRating} onChange={onStarRatingChange} />

      <label className="form-field">
        <span className="form-label">
          Image URL <span className="required">*</span>
        </span>
        <input
          type="url"
          value={imageUrl}
          onChange={(e) => onImageUrlChange(e.target.value)}
          placeholder="https://..."
        />
        <span className="form-hint">Paste image address (Right Click → Copy Image Address)</span>
      </label>

      {imageUrl && (
        <div className="form-image-preview">
          <img src={imageUrl} alt="Preview" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
        </div>
      )}

      <label className="form-field">
        <span className="form-label">
          Tags <span className="required">*</span>
        </span>
        <input
          type="text"
          value={tags}
          onChange={(e) => onTagsChange(e.target.value)}
          placeholder="electronics, tablet, featured"
        />
        <span className="form-hint">Example: electronics, tablet, featured</span>
      </label>

      <label className="form-field">
        <span className="form-label">Description</span>
        <textarea
          rows={4}
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          placeholder="Product description"
        />
        <span className="form-hint optional-hint">Optional</span>
      </label>
    </div>
  );
}

export function buildProductPayload(form) {
  const tagList = form.tags
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const categories = ['Electronics', 'Accessories', 'Wearables', 'Audio'];
  const matchedCategory = tagList.find((tag) =>
    categories.some((category) => category.toLowerCase() === tag.toLowerCase())
  );

  return {
    name: form.productName,
    price: Number(form.price),
    image: form.imageUrl,
    description: form.description || null,
    tags: tagList,
    category: matchedCategory
      ? categories.find((c) => c.toLowerCase() === matchedCategory.toLowerCase())
      : 'Electronics',
    discountPercent: form.discountEnabled ? Number(form.discountPercent) || 0 : 0,
    ratings: Array(5).fill(form.starRating),
    inStock: true,
    stockQuantity: 20,
    isFeatured: tagList.some((tag) => tag.toLowerCase() === 'featured'),
  };
}
