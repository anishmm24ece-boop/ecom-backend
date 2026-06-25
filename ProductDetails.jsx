function ProductDetails() {
  return (
    <div className="product-container">
      <img
        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
        alt="Watch"
        className="watch-image"
      />

      <div className="product-info">
        <h2>Luxury Watch</h2>

        <p>
          Premium stainless steel watch with elegant design and water resistance.
        </p>

        <h3>₹4,999</h3>

        <button>Buy Now</button>
      </div>
    </div>
  );
}

export default ProductDetails;