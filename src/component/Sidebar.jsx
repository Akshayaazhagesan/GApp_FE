import React, { useState, useEffect } from 'react';

const sidebarOverlay = {
  position: "fixed",
  top: 0, right: 0, bottom: 0, left: 0,
  backgroundColor: "rgba(0,0,0,0.4)",
  display: "flex",
  justifyContent: "flex-end",
  zIndex: 999
};

const sidebarStyle = {
  width: "350px",
  backgroundColor: "#fefefe",
  height: "100%",
  padding: "25px",
  overflowY: "auto",
  position: "relative",
  boxShadow: "-2px 0 10px rgba(0,0,0,0.1)",
};

const closeBtnStyle = {
  position: "absolute",
  top: "15px",
  right: "15px",
  background: "#ff4d4f",
  color: "#fff",
  border: "none",
  borderRadius: "50%",
  width: "32px",
  height: "32px",
  fontWeight: "bold",
  cursor: "pointer",
};

const cartItemStyle = {
  background: "#f9f9f9",
  borderRadius: "10px",
  padding: "15px",
  marginBottom: "15px",
  border: "1px solid #e0e0e0",
};

const buyNowStyle = {
  marginTop: "20px",
  padding: "12px",
  backgroundColor: "#28a745",
  color: "#fff",
  width: "100%",
  border: "none",
  borderRadius: "8px",
  fontWeight: "bold",
  fontSize: "16px",
  cursor: "pointer",
};

const qtyStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  maxWidth: "120px",
  marginTop: "10px",
  padding: "5px",
  backgroundColor: "#fff",
  borderRadius: "5px",
  border: "1px solid #ddd",
};





export default function Sidebar({ setIsCartOpen, cartItems }) {
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    const initialQuantities = {};
    cartItems.forEach(item => {
      initialQuantities[item._id] = 1;
    });
    setQuantities(initialQuantities);
  }, [cartItems]);

  const handleIncrement = (id) => {
    setQuantities(prev => ({
      ...prev,
      [id]: prev[id] + 1
    }));
  };

  const handleDecrement = (id) => {
    setQuantities(prev => ({
      ...prev,
      [id]: prev[id] > 1 ? prev[id] - 1 : 1
    }));
  };

  const totalPrice = cartItems.reduce((acc, item) => {
    const qty = quantities[item._id] || 1;
    return acc + item.price * qty;
  }, 0);

  const BuyNow = () => {
        var options = {
            key: "rzp_test_xtkRHI1sGHBCGM",
            key_secret: "3nIQtwifGeUyqOvkRI689JSh",
            amount: totalPrice * 100,
            currency: "INR",
            name: "Product Delivery",
            description: "for testing purpose...",
            handler: function (response) {
                alert(response.razorpay_payment_id)
                window.location.reload();
            },
            profill: {
                name: 'Akshaya Azhagesan',
                email: 'akshaya@gmail.com',
                contact: '9345681351'
            },
            notes: {
                address: "Razorpay Corporate"
            },
            theme: {
                color: "#522cdbff"
            }
        }
        var pay=new window.Razorpay(options)
        pay.open();
    }

  return (
    <div style={sidebarOverlay}>
      <div style={sidebarStyle}>
        <h2>Your Cart</h2>
        <button style={closeBtnStyle} onClick={() => setIsCartOpen(false)}>X</button>

        {cartItems.length > 0 ? (
          cartItems.map((ele) => (
            <div style={cartItemStyle} key={ele._id}>
              <h4>{ele.productname?.toUpperCase()}</h4>
              <p>Price: ₹{ele.price}</p>
              <p>★ {ele.rating}</p>
              <div style={qtyStyle}>
                <button onClick={() => handleDecrement(ele._id)}>-</button>
                <span>{quantities[ele._id]}</span>
                <button onClick={() => handleIncrement(ele._id)}>+</button>
              </div>
              <p><b>Subtotal:</b> ₹{ele.price * (quantities[ele._id] || 1)}</p>
            </div>
          ))
        ) : (
          <h3>Your Cart is Empty</h3>
        )}

        <h2>Total Amount: ₹{totalPrice}</h2>
        <button style={buyNowStyle} onClick={BuyNow}>Buy Now</button>
      </div>
    </div>
  );
}