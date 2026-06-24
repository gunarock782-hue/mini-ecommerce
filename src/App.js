import React, { useState } from "react";
import "./App.css";

function App() {
  const books = [
    { id: 1, name: "React JS Guide", price: 599 },
    { id: 2, name: "Java Programming", price: 499 },
    { id: 3, name: "Python for Beginners", price: 699 },
    { id: 4, name: "HTML & CSS Mastery", price: 399 },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (book) => {
    const exist = cart.find((item) => item.id === book.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === book.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...book, quantity: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="container">

      <h1>📚 Programming Books Store</h1>

      <div className="book-grid">
        {books.map((book) => (
          <div className="book-card" key={book.id}>
            <div className="book-icon">📖</div>

            <h3>{book.name}</h3>

            <p className="price">₹{book.price}</p>

            <button onClick={() => addToCart(book)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="cart-section">
        <h2>🛒 Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>No books added yet.</p>
        ) : (
          cart.map((item) => (
            <div className="cart-item" key={item.id}>

              <span>{item.name}</span>

              <div>
                <button onClick={() => decreaseQty(item.id)}>
                  -
                </button>

                <span className="qty">
                  {item.quantity}
                </span>

                <button onClick={() => increaseQty(item.id)}>
                  +
                </button>
              </div>

              <span>
                ₹{item.price * item.quantity}
              </span>

            </div>
          ))
        )}

        <h3 className="total">
          Total: ₹{totalPrice}
        </h3>

      </div>

    </div>
  );
}

export default App;