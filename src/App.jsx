import React from 'react';
import Banner from './components/Banner';
import Header from './components/Header';
import ProductApp from './components/ProductApp'; // Nuevo componente integrado
import './styles/app.css';

function App() {
  return (
    <div className="container">
      <Banner />
      <Header />
      <ProductApp />
    </div>
  );
}

export default App;

