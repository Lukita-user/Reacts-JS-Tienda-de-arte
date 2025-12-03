// components/Banner.jsx
import React from 'react';
import bannerImg from '../imagenes/Banner.jpg'

const Banner = () => {
  return (
    <footer className="banner">
      <img
        src={bannerImg}
        alt="Banner ConsteArt"
        className="banner-image"
      />
    </footer>
  );
};

export default Banner;