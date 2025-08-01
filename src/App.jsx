import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./component/Login";
import Register from "./component/Register.jsx";
import Navbar from "./component/Navbar.jsx";
import Home from './component/Home.jsx';
import Show from "./component/ShowProduct.jsx";
import Sidebar from "./component/Sidebar.jsx";
function App() {

  const[ cartItems,setCartItems]=useState([]);
   const[ isCartOpen,setIsCartOpen]=useState(false);
  
   
  return (
    
    <Router>
      <Navbar cartItems={cartItems}setIsCartOpen={setIsCartOpen}/>
      {isCartOpen && <Sidebar  cartItems={cartItems} setIsCartOpen={setIsCartOpen}/>}
      <Routes>
      
        <Route path="/home" element={<Home cartItems={cartItems} setCartItems={setCartItems}/>} />
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/show/:id" element={<Show />} />
        
      </Routes>
    </Router>
  );
}

export default App;
