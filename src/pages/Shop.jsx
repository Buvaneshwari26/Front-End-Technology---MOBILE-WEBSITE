import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";

const Shop = () => {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const products = [
    { id: 1, name: "iPhone 15 Pro", price: 89999 },
    { id: 2, name: "Samsung Galaxy S24", price: 74999 },
    { id: 3, name: "Google Pixel 8", price: 65999 },
    { id: 4, name: "OnePlus 12", price: 56999 },
    { id: 5, name: "Xiaomi 14", price: 49999 },
    { id: 6, name: "Nothing Phone 2", price: 42999 },
  ];

  const handleAdd = (product) => {
    if (!user) {
      alert("Please register to add items to cart!");
      return;
    }
    dispatch(addToCart(product));
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="shop-page container">
      <h1>Mobile Shop</h1>
      {!user && <p> Please register to add items!</p>}
      <div className="products-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <h3>{p.name}</h3>
            <p>Price: ₹{p.price}</p>
            <button onClick={() => handleAdd(p)} disabled={!user}>
              {user ? "Add to Cart " : "Register to Buy"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
