import React from 'react'
import Home from './Components/Home'
import {BrowserRouter, Routes, Route, Link} from "react-router-dom"
import Adminpage from './Components/Adminpage';
import About from './Components/About';
import Contact from './Components/Contact';
import Documents from './Components/Documents';
import AdminRoute from './routes/adminRoute';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin/*" element={<AdminRoute />} />

       
      </Routes>
    </BrowserRouter>
  );
}

export default App
