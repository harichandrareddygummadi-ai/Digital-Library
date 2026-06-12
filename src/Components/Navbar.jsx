function Navbar({
  setPage,
  cartCount,
}) {
  return (
    <nav className="navbar">
      <h2>📚 Digital Library</h2>

      <div>
        <button onClick={() => setPage("home")}>
          Home
        </button>

        <button
          onClick={() =>
            setPage("library")
          }
        >
          Library
        </button>

        <button onClick={() => setPage("add")}>
          Add Resource
        </button>

        <button
          onClick={() =>
            setPage("about")
          }
        >
          About
        </button>

        <button
          className="cart-btn"
          onClick={() =>
            setPage("cart")
          }
        >
          🛒 Cart

          <span className="cart-count">
            {cartCount}
          </span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;