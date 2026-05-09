import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  removeItem,
  increaseQuantity,
  decreaseQuantity,
} from '../redux/CartSlice';
import Navbar from './Navbar';

function CartItem() {
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const totalAmount = useSelector((state) => state.cart.totalAmount);
  const dispatch = useDispatch();

  const handleIncrease = (id) => {
    dispatch(increaseQuantity(id));
  };

  const handleDecrease = (id) => {
    dispatch(decreaseQuantity(id));
  };

  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  const handleCheckout = () => {
    setShowCheckoutModal(true);
  };

  return (
    <div className="cart-page">
      <Navbar />
      <div className="cart-container">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <div className="cart-summary">
            <div className="summary-item">
              <span>Total Plants</span>
              <strong>{totalQuantity}</strong>
            </div>
            <div className="summary-item">
              <span>Total Cost</span>
              <strong>${totalAmount.toFixed(2)}</strong>
            </div>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty</h2>
            <p>Add some beautiful plants to get started!</p>
            <Link to="/products">
              <button className="continue-shopping-btn">Browse Plants</button>
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-image"
                  />
                  <div className="cart-item-details">
                    <h3>{item.name}</h3>
                    <p className="unit-price">Unit Price: ${item.price}</p>
                  </div>
                  <div className="quantity-controls">
                    <button
                      className="quantity-btn"
                      onClick={() => handleDecrease(item.id)}
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button
                      className="quantity-btn"
                      onClick={() => handleIncrease(item.id)}
                    >
                      +
                    </button>
                  </div>
                  <div className="item-total">
                    <span>Subtotal</span>
                    <strong>${item.totalPrice.toFixed(2)}</strong>
                  </div>
                  <button
                    className="delete-btn"
                    onClick={() => handleRemove(item.id)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-actions">
              <Link to="/products">
                <button className="continue-shopping-btn">
                  Continue Shopping
                </button>
              </Link>
              <button className="checkout-btn" onClick={handleCheckout}>
                Checkout
              </button>
            </div>
          </>
        )}
      </div>

      {showCheckoutModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>🌿 Coming Soon!</h2>
            <p>
              Our checkout feature is under development. Thank you for your
              patience!
            </p>
            <button
              className="modal-close-btn"
              onClick={() => setShowCheckoutModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartItem;
