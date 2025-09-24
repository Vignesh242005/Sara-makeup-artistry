import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import { useNavigate } from 'react-router-dom';
import slide1 from '../assets/1.png';
import slide2 from '../assets/2.png';
import slide3 from '../assets/3.png';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import saralogo from '../assets/saralogo.png';

function Home() {
  const slides = [
    {
      image: slide1,
      text: 'Discover Our Amazing Services!',
    },
    {
      image: slide2,
      text: 'Quality and Excellence Guaranteed',
    },
    {
      image: slide3,
      text: 'Join Our Satisfied Customers',
    },
  ];

  const position = [8.718726, 77.673804];

  const customIcon = L.icon({
    iconUrl: saralogo,
    iconSize: [41, 41],
    iconAnchor: [12, 41],
    popupAnchor: [-41, -41],
  });

  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem('token'));

  const handleBookNow = () => {
    if (isLoggedIn) {
      navigate('/booking');    // Route to Booking page if logged in
    } else {
      navigate('/login');      // Route to Login page if not logged in
    }
  };

  return (
    <div>
      {/* Carousel Section */}
      <Carousel
        autoPlay
        interval={5000}
        infiniteLoop
        showThumbs={false}
        showStatus={false}
        showArrows={true}
        swipeable={true}
      >
        {slides.map((slide, index) => (
          <div key={index} className="carousel-slide">
            <img src={slide.image} alt={`Slide ${index + 1}`} />
            <div className="legend">{slide.text}</div>
          </div>
        ))}
      </Carousel>

      {/* Welcome Section */}
      <div className="container text-center my-10">
        <h1>Welcome to Sara Makeup Artistry</h1>
        <p>
          Explore our top-notch services designed to meet your needs and make every
          occasion special.
        </p>
        <button
          className="book-now-btn bg-yellow-500 text-white px-6 py-3 rounded font-bold my-6"
          onClick={handleBookNow}
        >
          Book Now
        </button>

        {/* Vision and Mission Section */}
        <div className="vision-mission my-12">
          <div className="mb-10">
            <h2 className="text-yellow-500 text-2xl font-bold mb-4">OUR VISION</h2>
            <p className="text-lg max-w-3xl mx-auto">
              Our vision at Sara Makeup Artistry is to be the beacon of trust and
              excellence in the makeup industry. We aspire to be the first choice
              for clients seeking beauty services, known for our dedication to
              quality and customer satisfaction. We envision a future where our
              name is synonymous with beauty, trust, and professionalism. With
              every booking, we aim to strengthen our bond with our clients,
              ensuring that their trust in us is unwavering and everlasting.
            </p>
          </div>

          <div>
            <h2 className="text-yellow-500 text-2xl font-bold mb-4">OUR MISSION</h2>
            <p className="text-lg max-w-3xl mx-auto">
              At Sara Makeup Artistry, our mission is to touch the lives of as
              many clients as possible, ensuring their satisfaction and happiness.
              We strive to exceed expectations and deliver exceptional service
              that leaves a lasting impression. With every makeup session, our
              goal is to create a moment of beauty and joy that our clients will
              cherish forever. We are proud to have already served thousands of
              families, and we are committed to earning the trust of many more.
            </p>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="map-section">
        <h2 className="text-center text-2xl font-bold my-6">Find Us Here</h2>
        <MapContainer
          center={position}
          zoom={15}
          style={{ height: '400px', width: '100%' }}
          className="leaflet-map"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <Marker position={position} icon={customIcon}>
            <Popup>Sara Makeup Artistry</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}

export default Home;
