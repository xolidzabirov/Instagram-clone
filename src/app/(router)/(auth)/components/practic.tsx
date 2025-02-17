// components/InstagramPage.js

import React, { useState, useEffect } from 'react';
import "./practic.css";

const images = [
  "https://static.cdninstagram.com/images/instagram/xig/homepage/screenshots/screenshot1-2x.png",
  "https://static.cdninstagram.com/images/instagram/xig/homepage/screenshots/screenshot2-2x.png",
  "https://static.cdninstagram.com/images/instagram/xig/homepage/screenshots/screenshot3-2x.png",
  "https://static.cdninstagram.com/images/instagram/xig/homepage/screenshots/screenshot4-2x.png",
];

const InstagramPage = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="xamitd3">
      <div className="image-container">
        <img
          alt={`Instagram Screenshot ${currentImageIndex + 1}`}
          className="slideshow-image"
          src={images[currentImageIndex]}
        />
      </div>
    </div>
  );
};

export default InstagramPage;
