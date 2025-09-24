import React, { useState } from 'react';

// Importing 21 images with correct extensions
import img1 from '../assets/makeup1.jpg';
import img2 from '../assets/makeup2.jpeg';
import img3 from '../assets/makeup3.jpg';
import img4 from '../assets/makeup4.jpg';
import img5 from '../assets/makeup5.jpg';
import img6 from '../assets/makeup6.jpg';
import img7 from '../assets/makeup7.jpg';
import img8 from '../assets/makeup8.jpeg';
import img9 from '../assets/makeup9.jpeg';
import img10 from '../assets/makeup10.jpeg';
import img11 from '../assets/makeup11.jpeg';
import img12 from '../assets/makeup12.jpeg';
import img13 from '../assets/makeup13.jpg';
import img14 from '../assets/makeup14.jpeg';
import img15 from '../assets/makeup15.jpeg';
import img16 from '../assets/makeup16.jpg';
import img17 from '../assets/makeup17.jpeg';
import img18 from '../assets/makeup18.jpg';
import img19 from '../assets/makeup19.jpg';
import img20 from '../assets/makeup20.jpg';
import img21 from '../assets/makeup21.jpeg';

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    { src: img1, alt: 'Makeup Work 1' },
    { src: img2, alt: 'Makeup Work 2' },
    { src: img3, alt: 'Makeup Work 3' },
    { src: img4, alt: 'Makeup Work 4' },
    { src: img5, alt: 'Makeup Work 5' },
    { src: img6, alt: 'Makeup Work 6' },
    { src: img7, alt: 'Makeup Work 7' },
    { src: img8, alt: 'Makeup Work 8' },
    { src: img9, alt: 'Makeup Work 9' },
    { src: img10, alt: 'Makeup Work 10' },
    { src: img11, alt: 'Makeup Work 11' },
    { src: img12, alt: 'Makeup Work 12' },
    { src: img13, alt: 'Makeup Work 13' },
    { src: img14, alt: 'Makeup Work 14' },
    { src: img15, alt: 'Makeup Work 15' },
    { src: img16, alt: 'Makeup Work 16' },
    { src: img17, alt: 'Makeup Work 17' },
    { src: img18, alt: 'Makeup Work 18' },
    { src: img19, alt: 'Makeup Work 19' },
    { src: img20, alt: 'Makeup Work 20' },
    { src: img21, alt: 'Makeup Work 21' },
  ];


  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <div className="gallery-page">
      <h1>Our Makeup Works</h1>
      <div className="masonry-gallery">
        {images.map((image, index) => (
          <div key={index} className="masonry-item">
            <img
              src={image.src}
              alt={image.alt}
              onClick={() => setSelectedImage(image.src)} 
              style={{ cursor: 'pointer' }} 
            />
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="lightbox" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <span className="lightbox-close" onClick={closeLightbox}>
              &times;
            </span>
            <img src={selectedImage} alt="Enlarged view" className="lightbox-image" />
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;