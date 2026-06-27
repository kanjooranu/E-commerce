import { discountedPrice } from '../utils/productHelpers';

export default function ProductCard({ product, onView, onAddToCart, inCart }) {
  const salePrice = discountedPrice(product.price, product.discountPercent);
  const displayPrice = salePrice ?? product.price;

  return (
    <article className="product-card">
      <button type="button" className="product-card-media" onClick={() => onView(product)}>
        <img src={product.image} alt={product.name} loading="lazy" />
      </button>

      <div className="product-card-body">
        <button type="button" className="product-card-title" onClick={() => onView(product)}>
          {product.name}
        </button>

        <div className="product-card-price">
          <span className="price-current">${displayPrice.toFixed(2)}</span>
          {salePrice && (
            <span className="price-was">${product.price.toFixed(2)}</span>
          )}
        </div>

        <div className="product-card-actions">
          <button type="button" className="btn btn-card-secondary" onClick={() => onView(product)}>
            View details
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={!product.inStock}
            onClick={() => onAddToCart(product)}
          >
            {inCart ? 'Added' : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  );
}
