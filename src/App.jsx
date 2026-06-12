import { useState, useEffect } from "react";
import Navbar from "./Components/Navbar";
import Home from "./pages/Home";
import Library from "./pages/Library";
import AddResource from "./pages/AddResource";
import About from "./pages/About";
import Cart from "./pages/Cart";
import Footer from "./Components/Footer";

function App() {
  const [page, setPage] = useState("home");

  const [resources, setResources] = useState(() => {
    const saved = localStorage.getItem("resources");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            title: "React Engineering",
            author: "John Smith",
            category: "Frontend",
          },
          {
            id: 2,
            title: "JavaScript Mastery",
            author: "David Lee",
            category: "Programming",
          },
        ];
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "resources",
      JSON.stringify(resources)
    );
  }, [resources]);

  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  const addResource = (newBook) => {
    setResources((prev) => [...prev, newBook]);
  };

  const addToCart = (book) => {
    const exists = cart.find(
      (item) => item.id === book.id
    );

    if (!exists) {
      setCart((prev) => [...prev, book]);
    }
  };

  const removeFromCart = (id) => {
    setCart((prev) =>
      prev.filter((book) => book.id !== id)
    );
  };

  const renderPage = () => {
    switch (page) {
      case "library":
        return (
          <Library
            resources={resources}
            addToCart={addToCart}
          />
        );

      case "add":
        return (
          <AddResource
            addResource={addResource}
          />
        );

      case "about":
        return <About />;

      case "cart":
        return (
          <Cart
            cart={cart}
            removeFromCart={removeFromCart}
          />
        );

      default:
        return <Home />;
    }
  };

  return (
    <>
      <Navbar
        setPage={setPage}
        cartCount={cart.length}
      />

      {renderPage()}

      <Footer />
    </>
  );
}

export default App;