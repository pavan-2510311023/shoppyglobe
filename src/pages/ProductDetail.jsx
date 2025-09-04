import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice"; // adjust path

export default function ProductDetail({ id }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    let active = true;

    async function fetchDetail() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`https://dummyjson.com/products/${id}`);
        if (!res.ok) throw new Error(`Failed to fetch product #${id}`);

        const data = await res.json();
        if (active) setProduct(data);
      } catch (e) {
        if (active) setError(e.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchDetail();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <div>Loading product…</div>;
  if (error) return <div role="alert">Error: {error}</div>;
  if (!product) return null;

  return (
    <section className="container" style={{ display: "grid", gap: "1rem" }}>
      <div
        className="card"
        style={{ gridTemplateColumns: "1fr", display: "grid" }}
      >
        <img src={product.thumbnail} alt={product.title} />
        <div className="content">
          <h2 style={{ marginTop: 0 }}>{product.title}</h2>
          <div className="price" style={{ fontSize: "1.25rem" }}>
            ${product.price}
          </div>
          <p style={{ color: "#cbd5e1" }}>{product.description}</p>
          <div
            style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}
          >
            <span className="cart-badge">Brand: {product.brand}</span>
            <span className="cart-badge">Category: {product.category}</span>
            <span className="cart-badge">⭐ {product.rating}</span>
          </div>
          <div style={{ marginTop: "0.75rem" }}>
            <button
              className="btn"
              onClick={() => dispatch(addToCart(product))}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {Array.isArray(product.images) && product.images.length > 1 && (
        <div className="grid">
          {product.images.slice(0, 4).map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`${product.title} ${i + 1}`}
              className="card"
            />
          ))}
        </div>
      )}
    </section>
  );
}
