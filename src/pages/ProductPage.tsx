import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "../styles/ProductPage/ProductPage.css";

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  variants: string[];
  inStock: boolean;
}

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<string>("");

  useEffect(() => {
    fetch(`http://localhost:5000/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch product");
        return res.json();
      })
      .then((data) => {
        setProduct({
          ...data,
          price: Number(data.price),
        });
        setSelectedVariant(data.variants[0] || "");
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = (productId: string, variant: string) => {
    alert(`Added product ${productId} (${variant}) to cart`);
  };

  if (loading) return <p>Loading product...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!product) return <p>Product not found</p>;

  return (
    <div className="product-page-container">
      <img
        src={`/${product.imageUrl}`}
        alt={product.name}
        className="product-image"
      />
      <div className="product-details">
        <h1>{product.name}</h1>
        <p className="price">${product.price.toFixed(2)}</p>

        <label htmlFor="variant-select">Variant:</label>
        <select
          id="variant-select"
          value={selectedVariant}
          onChange={(e) => setSelectedVariant(e.target.value)}
        >
          {product.variants.map((variant) => (
            <option key={variant} value={variant}>
              {variant}
            </option>
          ))}
        </select>

        <button
          disabled={!product.inStock}
          onClick={() => handleAddToCart(product.id, selectedVariant)}
        >
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
};

export default ProductPage;
