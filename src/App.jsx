import React from 'react';
import HeroSection from './components/HeroSection/HeroSection';
import WhatWeDo from './components/WhatWeDo/WhatWeDo';
import Footer from './components/Footer/Footer';
import AIinnovation from './components/AIinnovation/AIinnovation';
import Mesh from './components/Mesh/Mesh'; 

function App() {
  return (
    <>
      <Mesh /> 
      <HeroSection />
      <WhatWeDo />
      <AIinnovation />
      <Footer />
    </>
  );
}

export default App;
