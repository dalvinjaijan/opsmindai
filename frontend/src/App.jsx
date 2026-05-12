import React from 'react'
import Home from './Components/Home'
import {BrowserRouter, Routes, Route, Link} from "react-router-dom"
import Adminpage from './Components/Adminpage';
import About from './Components/About';
import Contact from './Components/Contact';
import Documents from './Components/Documents';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/adminpage" element={<Adminpage />} />
        <Route path="/documents" element={<Documents />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
