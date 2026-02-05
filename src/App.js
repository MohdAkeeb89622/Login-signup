import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Signin from "./Signin";
import Profile from "./Profile";
import Shop from "./Shop";




function App() {
  const token = localStorage.getItem("accessToken");




  return (
    <div className="wrapper">
    
        <Routes>
          <Route
            path="/"
            element={token ? <Navigate to="/profile"/> : <Navigate to="/Signin"/>}
          />
        
          <Route path="/profile" element={<Profile />} />
          <Route path="/Signin" element={<Signin />} />
          <Route path="/Shop" element={<Shop />} />
        </Routes>
 
    </div>
  );
}

export default App;
