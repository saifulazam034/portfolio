import React from 'react';
import Baner from '../components/Baner';
import About from '../components/About';
import Portfolio from '../components/Portfolio';
import Exprience from '../components/Exprience';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <div>
      <Baner/>
      <About/>
      <Portfolio/>
      <Exprience/>
      <Contact/>
    </div>
  );
}

export default Home;
