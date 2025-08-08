import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/ProductPage/ProductCard.css";

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  variants: string[];
  inStock: boolean;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: string, variant: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);

  return (
    <div className="product-card">
      <Link
        to={`/products/${product.id}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <img src={`/${product.imageUrl}`} alt={product.name} />
        <div className="product-info">
          <h2>{product.name}</h2>
          <p className="price">${product.price.toFixed(2)}</p>
          {product.variants.length <= 1 && (
            <p className="variant-label">Variant: {selectedVariant}</p>
          )}
        </div>
      </Link>

      {product.variants.length > 1 && (
        <label>
          Variant:
          <select
            value={selectedVariant}
            onChange={(e) => setSelectedVariant(e.target.value)}
          >
            {product.variants.map((variant) => (
              <option key={variant} value={variant}>
                {variant}
              </option>
            ))}
          </select>
        </label>
      )}

      <button
        onClick={() => onAddToCart(product.id, selectedVariant)}
        disabled={!product.inStock}
      >
        {product.inStock ? "Add to Cart" : "Out of Stock"}
      </button>
    </div>
  );
};

export default ProductCard;
