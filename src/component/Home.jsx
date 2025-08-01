      
      
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";




const GroceryHome = ({cartItems,setCartItems}) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [savedProducts, setSavedProducts] = useState([]);
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({

    name: "",
    description: "",
    price: "",
    quantity: "",
    rating: "",
    expdate: "",
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    axios
      .get(" https://gapp-m1fp.onrender.com/products")
      .then((res) => setProducts(res.data.data))
      .catch((err) => console.log(err));
  };

  const toggleModal = () => setShowModal(!showModal);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post(" https://gapp-m1fp.onrender.com/postproduct", formData)
      .then((res) => {
        alert(res.data.message);
        fetchProducts();
        toggleModal();
      })
      .catch((err) => {
        alert(err.message);
        console.error(err);
      });
    setFormData({
      name: "",
      description: "",
      price: "",
      quantity: "",
      rating: "",
      expdate: "",
    });
  };

  const toggleSaveProduct = (product) => {
    setSavedProducts((prev) => {
      const isAlreadySaved = prev.some((p) => p._id === product._id);
      return isAlreadySaved
        ? prev.filter((p) => p._id !== product._id)
        : [...prev, product];
    });
  };

  const addToCart = (product) => {
    const exist= cartItems.find((e)=>{
      return e._id===product._id
    })
    if (!exist)setCartItems([...cartItems,product])
      else alert('Aldredy added')
  };

  const fallbackImage =
    "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzQ0NCIgZD0iTTEyLDIuNUMyLDIuNSAyLDExLjUgMiwxMS41QzIsMTcuNSAxMS41LDIxLjUgMTIsMjEuNUMxMi41LDIxLjUgMjIsMTcuNSAyMiwxMS41QzIyLDExLjUgMjIsMi41IDEyLDIuNVpNMTIsMTkuNUM3LjMsMTkuNSAzLjUsMTYuNSAzLjUsMTEuNUMzLjUsNy4zIDcuMyw0LjUgMTIsNC41QzE2LjcsNC41IDIwLjUsNy4zIDIwLjUsMTEuNUMyMC41LDE2LjUgMTYuNywxOS41IDEyLDE5LjVNMTIsNkM4LjcsNiA2LDguNyA2LDEyQzYsMTUuMyA4LjcsMTggMTIsMThDMTUuMywxOCAxOCwxNS4zIDE4LDEyQzE4LDguNyAxNS4zLDYgMTIsNloiLz48L3N2Zz4=";

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Grocery Store</h1>
        <div style={styles.searchContainer}>
          <div style={styles.searchWrapper}>
            <input
              type="text"
              placeholder="Search groceries..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={styles.searchInput}
            />
            <button style={styles.searchBtn}>
              <svg style={styles.searchIcon} viewBox="0 0 24 24">
                <path d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 0 0 1.48-5.34c-.47-2.78-2.79-5-5.59-5.34a6.505 6.505 0 0 0-7.27 7.27c.34 2.8 2.56 5.12 5.34 5.59a6.5 6.5 0 0 0 5.34-1.48l.27.28v.79l4.25 4.25c.41.41 1.08.41 1.49 0 .41-.41.41-1.08 0-1.49L15.5 14zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
              </svg>
            </button>
          </div>
          <button style={styles.addBtn} onClick={toggleModal}>
            <span style={styles.addIcon}>+</span> Add Product
          </button>
        </div>
      </div>
      <div style={styles.cardGrid}>
        {products
          .filter((product) =>
            product.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((product) => {
            const isSaved = savedProducts.some((p) => p._id === product._id);
            
            const ratingValue = Math.floor(product.rating || 0); // Handle undefined rating
            const fallbackImage =
              "https://cdn-icons-png.flaticon.com/512/590/590678.png";
              return (
  <div
    key={product._id}
    style={styles.card}
    
  >

                <div style={styles.cardImageContainer}>
                  <img
                    src={product.image || fallbackImage}
                    alt={product.name}
                    style={styles.image}
                    onClick={() => navigate(`/show/${product._id}`)} 
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = fallbackImage;
                    }}
                  />
                  
                </div>
                <div style={styles.cardContent}>
                  <h3 style={styles.productName}>{product.name}</h3>
                  <p style={styles.description}>
                    {product.description || "No description available"}
                  </p>
                  <div style={styles.details}>
                    <p style={styles.price}>
                      ₹{product.price?.toFixed(2) || "0.00"}
                    </p>
                    <p style={styles.quantity}>
                      {product.quantity
                        ? `${product.quantity} qty`
                        : "Out of stock"}
                    </p>
                  </div>
                  <div style={styles.ratingContainer}>
  <div style={styles.rating}>
    {Array.from({ length: 5 }).map((_, i) => (
      <span
        key={i}
        style={i < ratingValue ? styles.starFilled : styles.starEmpty}
      >
        ★
      </span>
    ))}
    <span style={styles.ratingText}>
      {product.rating || "Not rated"}
    </span>
  </div>

  <button
    onClick={(e) => {
      e.stopPropagation(); // Prevents card navigation
      addToCart(product);
    }}
    style={styles.cartBtn}
  >
    🛒 Add to Cart
  </button>

  <button
    onClick={() => toggleSaveProduct(product)}
    style={styles.saveIconBtn}
    aria-label={isSaved ? "Unsave product" : "Save product"}
  >
    {isSaved ? (
      <svg style={styles.saveIcon} viewBox="0 0 24 24">
        <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z" />
      </svg>
    ) : (
      <svg style={styles.saveIconOutline} viewBox="0 0 24 24">
        <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15l-5-2.18L7 18V5h10v13z" />
      </svg>
    )}
  </button>
</div>

                </div>
              </div>
            );
          })}
      </div>

      {showModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>Add New Product</h3>
              <button onClick={toggleModal} style={styles.closeBtn}>
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Product Name</label>
                <input
                  style={styles.input}
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Description</label>
                <input
                  style={styles.input}
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Price</label>
                <input
                  style={styles.input}
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Quantity</label>
                <input
                  style={styles.input}
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Rating</label>
                <input
                  style={styles.input}
                  type="number"
                  min="1"
                  max="5"
                  step="0.1"
                  name="rating"
                  value={formData.rating}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Expiry Date</label>
                <input
                  style={styles.input}
                  type="date"
                  name="expdate"
                  value={formData.expdate}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <button type="submit" style={styles.submitBtn}>
                Add Product

              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: "15px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f5f7fa",
    minHeight: "100vh",
    Width:"100%,"
   
  },
  header: {
    marginBottom: "20px",
  },
  title: {
    color: "#2c3e50",
    fontSize: "1.8rem",
    marginBottom: "15px",
    fontWeight: "600",
    textAlign: "center",
  },
  searchContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
    marginBottom: "15px",
  },
  searchWrapper: {
    position: "relative",
    width: "60%",
  },
  searchInput: {
    width: "100%",
    padding: "10px 15px 10px 40px",
    fontSize: "14px",
    borderRadius: "20px",
    border: "1px solid #ddd",
    outline: "none",
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
  },
  searchBtn: {
    position: "absolute",
    left: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    padding: "5px",
  },
  searchIcon: {
    width: "18px",
    height: "18px",
    fill: "#7f8c8d",
  },
  addBtn: {
    backgroundColor: "#4CAF50",
    color: "#fff",
    padding: "10px 15px",
    border: "none",
    borderRadius: "20px",
    fontSize: "14px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "5px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  addIcon: {
    fontSize: "16px",
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "15px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    transition: "transform 0.2s, box-shadow 0.2s",
    "&:hover": {
      transform: "translateY(-3px)",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    },
  },
  cardImageContainer: {
    height: "160px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f8f9fa",
    padding: "15px",
    position: "relative",
  },
  image: {
    height: "100%",
    width: "auto",
    maxWidth: "100%",
    objectFit: "contain",
  },
  cardContent: {
    padding: "15px",
  },
  productName: {
    fontSize: "1.1rem",
    margin: "0 0 8px 0",
    color: "#2c3e50",
  },
  description: {
    fontSize: "12px",
    color: "#7f8c8d",
    margin: "0 0 10px 0",
    lineHeight: "1.4",
  },
  details: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
  },
  price: {
    fontSize: "1rem",
    fontWeight: "600",
    color: "#e74c3c",
    margin: 0,
  },
  quantity: {
    fontSize: "12px",
    color: "#7f8c8d",
    margin: 0,
    alignSelf: "center",
  },
  ratingContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  rating: {
    display: "flex",
    alignItems: "center",
  },
  starFilled: {
    color: "#f39c12",
    fontSize: "14px",
    marginRight: "2px",
  },
  starEmpty: {
    color: "#ddd",
    fontSize: "14px",
    marginRight: "2px",
  },
  ratingText: {
    fontSize: "12px",
    color: "#7f8c8d",
    marginLeft: "5px",
  },
  saveIconBtn: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    padding: "5px",
  },
  saveIcon: {
    width: "20px",
    height: "20px",
    fill: "#4CAF50",
  },
  saveIconOutline: {
    width: "20px",
    height: "20px",
    fill: "#7f8c8d",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modalContent: {
    width: "90%",
    maxWidth: "400px",
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    overflow: "hidden",
  },
  modalHeader: {
    padding: "15px",
    backgroundColor: "#4CAF50",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  modalTitle: {
    margin: 0,
    fontSize: "1.2rem",
  },
  closeBtn: {
    background: "transparent",
    border: "none",
    color: "#fff",
    fontSize: "20px",
    cursor: "pointer",
    padding: "0 10px",
  },
  form: {
    padding: "15px",
  },
  formGroup: {
    marginBottom: "15px",
  },
  label: {
    display: "block",
    marginBottom: "5px",
    color: "#2c3e50",
    fontSize: "13px",
    fontWeight: "500",
  },
  input: {
    width: "100%",
    padding: "8px 12px",
    fontSize: "14px",
    borderRadius: "5px",
    border: "1px solid #ddd",
    outline: "none",
  },
  submitBtn: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#4CAF50",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "600",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "5px",
  },
  cartBtn: {
  backgroundColor: "#3498db",
  color: "#fff",
  border: "none",
  padding: "6px 12px",
  borderRadius: "20px",
  fontSize: "12px",
  cursor: "pointer",
  marginLeft: "10px",
},

};

export default GroceryHome;
