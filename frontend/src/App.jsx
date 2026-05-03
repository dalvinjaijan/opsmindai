import React from 'react'
import Home from './Components/Home'
import {BrowserRouter, Routes, Route, Link} from "react-router-dom"
import Adminpage from './Components/Adminpage';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/adminpage' element={<Adminpage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
