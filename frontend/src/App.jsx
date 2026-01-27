import React, { useState } from 'react';
import './App.css';
import Navbar from './components/navbar';
import HomePage from './components/homepage';
import PlatformPage from './components/PlatformPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="App">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {currentPage === 'home' ? (
        <HomePage setCurrentPage={setCurrentPage} />
      ) : (
        <PlatformPage />
      )}
    </div>
  );
}

export default App;