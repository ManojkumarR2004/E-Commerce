// import AdvancedState from './AdvancedState';
// import './App.css'
// import AutoCounter from './Auto Counter';
// import ColorChanger from './colorchanger';
// import CounterApp from './counterapp';
// import UserList from './fetchApi';
// import LivePreview from './inputbox';
// import LoginForm from './simpleloginform';
// import Toggle from './toggle';
// import EffectCounter from './useEffectConsoleLog';
// import WindowResize from './Window Resize Tracker';


// function App(){
//  return <>
//  {/* <CounterApp></CounterApp> */}
//  {/* <Toggle/> */}
//  {/* <ColorChanger/> */}
//  {/* <LivePreview/>
//  <LoginForm/> */}
//  {/* <EffectCounter/> */}
//  {/* <WindowResize/>
//  <UserList/>
//  <AutoCounter/> */}
//  {/* <AdvancedState/> */}
//  </>
// }

// export default App;

// App.jsx
// import React from "react";
// import {Routes, Route, Link } from "react-router-dom";   // 🔥 MUST IMPORT
// import AdvancedState from "./components/AdvancedState";
// import DataFetcher from "./components/DataFetcher";
// import Counter from "./components/Counter"
// import EventHandling from "./components/EventHandling"

// function App() {
//   return (
//     <><nav style={{ padding: "15px", background: "#f2f2f2" }}>
//         <Link to="/AdvancedState">AdvancedState</Link> |{" "}
//         <Link to="/DataFetcher">DataFetcher</Link> |{" "}
//         <Link to="/Counter">Counter</Link> |{" "}
//         <Link to="/EventHandling">EventHandling</Link>
//       </nav>

//       <Routes>
//         <Route path="/AdvancedState" element={<AdvancedState />} />
//         <Route path="/DataFetcher" element={<DataFetcher />} />
//         <Route path="/Counter" element={<Counter />} />
//         <Route path="/EventHandling" element={<EventHandling />} />
//       </Routes>
//     </>
      
    
//   );
// }

// export default App;

import { useState } from "react";
import Products from "./Products.jsx";
import Cart from "./Cart.jsx";
import products from "./data.js";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  return (
    <div className="container">
      <h1>E-Commerce</h1>
      <p>Cart Items: {cart.length} </p>

      <Products products={products} addToCart={addToCart} />

      <Cart cart={cart} removeFromCart={removeFromCart} />
    </div>
  );
}

export default App;
