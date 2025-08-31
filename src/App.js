import React from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import NestedCheckbox from './components/NestedCheckbox';

import './styles/styles.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Home />
      <NestedCheckbox /> 
    </div>
  );
}


export default App;
