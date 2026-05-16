import React, { useContext, useState } from 'react'
import Navbar from './Navbar'
import Content from './Content'
import Login from './Login'
import Profile from './Profile';

const Home = () => {
        const [showLogin, setShowLogin] = useState(false);
        const [showProfile, setShowProfile] = useState(false);
  return (
    <div>
      {showLogin ? <Login setShowLogin={setShowLogin} /> : <></>}
      {showProfile ? <Profile setShowProfile={setShowProfile} /> : <></>}
      <Navbar setShowLogin={setShowLogin} setShowProfile={setShowProfile} />
      <Content />
    </div>
  );
};

export default Home
