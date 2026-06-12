function ResourceCard({
  resource,
  addToCart,
}) {
  return (
    <div className="card">
      <h3>{resource.title}</h3>

      <p>
        Author: {resource.author}
      </p>

      <span>{resource.category}</span>

      <button
        className="add-cart-btn"
        onClick={() =>
          addToCart(resource)
        }
      >
        📚 Add To Cart
      </button>
    </div>
  );
}

export default ResourceCard;