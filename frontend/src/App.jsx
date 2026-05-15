import React, { useContext, useState } from 'react'
import Home from './Components/Home'
import {BrowserRouter, Routes, Route, Link, Navigate} from "react-router-dom"
import Adminpage from './Components/Adminpage';
import About from './Components/About';
import Contact from './Components/Contact';
import Documents from './Components/Documents';
<<<<<<< HEAD
import Login from './Components/Login';
import ProtectedRoute from './Components/ProtectedRoute';
import { StoreContext } from './Context/StoreContext';
=======
import AdminRoute from './routes/adminRoute';
>>>>>>> 0bd5f5669a4a1fd0c0e44eb1aab5a76c1b7eb6b4

const App = () => {
  const {role, token} =useContext(StoreContext);
  return (
    <BrowserRouter>
      <Routes>
<<<<<<< HEAD
        {!token && (
          <>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
          </>
        )}
        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/login" element={<Navigate to="/" />} />

          {role != "admin" ? (
            <>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/adminpage" element={<Navigate to="/" />} />
              <Route path="/documents" element={<Navigate to="/" />} />
            </>
          ) : (
            <>
              <Route path="/" element={<Navigate to="/adminpage" />} />
              <Route path="/about" element={<Navigate to="/adminpage" />} />
              <Route path="/contact" element={<Navigate to="/adminpage" />} />
              <Route path="/adminpage" element={<Adminpage />} />
              <Route path="/documents" element={<Documents />} />
            </>
          )}
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
=======
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin/*" element={<AdminRoute />} />

       
>>>>>>> 0bd5f5669a4a1fd0c0e44eb1aab5a76c1b7eb6b4
      </Routes>
    </BrowserRouter>
  );
}

export default App
