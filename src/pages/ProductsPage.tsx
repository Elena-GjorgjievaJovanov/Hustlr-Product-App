import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard/ProductCard";
import "../styles/ProductPage/ProductsPage.css";

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  variants: string[];
  inStock: boolean;
}

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then((data) => {
        setProducts(Array.isArray(data) ? data : data.products);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleAddToCart = (productId: string, variant: string) => {
    alert(`Added product ${productId} (${variant}) to cart`);
  };

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error loading products: {error}</p>;

  return (
    <div className="products">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={{ ...product, price: Number(product.price) }}
          onAddToCart={handleAddToCart}
        />
      ))}
    </div>
  );
};

export default ProductsPage;
