import React, { useContext, useState } from 'react'
import Navbar from './Navbar'
import Content from './Content'
import Login from './Login'

const Home = () => {
        const [showLogin, setShowLogin] = useState(false);
  return (
    <div>
      {showLogin ? <Login setShowLogin={setShowLogin} /> : <></>}
      <Navbar setShowLogin={setShowLogin} />
      <Content />
    </div>
  );
};

export default Home
