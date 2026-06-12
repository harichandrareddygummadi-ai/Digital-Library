function Cart({
  cart,
  removeFromCart,
}) {
  return (
    <div className="container">
      <h1>🛒 My Cart</h1>

      {cart.length === 0 ? (
        <h2>No Books Added</h2>
      ) : (
        <div className="grid">
          {cart.map((book) => (
            <div
              key={book.id}
              className="card"
            >
              <h3>{book.title}</h3>

              <p>
                Author: {book.author}
              </p>

              <span>
                {book.category}
              </span>

              <button
                className="remove-btn"
                onClick={() =>
                  removeFromCart(book.id)
                }
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cart;