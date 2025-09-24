import mac from '../assets/mac.jpg';
import huda from '../assets/huda.jpg';
import maybelline from '../assets/maybelline.png';
import loreal from '../assets/loreal.png';
import kryolan from '../assets/kryolan.png';
import sephora from '../assets/sephora.jpg';
import icon from '../assets/icon.png';

function About() {
  const team = [
    { name: "Sara", role: "Bridal Makeup Specialist", img: icon },
    { name: "Anita", role: "HD Makeup Specialist", img: icon },
    { name: "Priya", role: "Party Makeup Artist", img: icon },
    { name: "Kavya", role: "Airbrush Makeup Expert", img: icon },
    { name: "Divya", role: "Editorial Makeup Artist", img: icon },
    { name: "Lakshmi", role: "Traditional Makeup Specialist", img: icon },
  ];

  const products = [
    { name: "MAC", img: mac },
    { name: "Huda Beauty", img: huda },
    { name: "Maybelline", img: maybelline },
    { name: "L'Oréal", img: loreal },
    { name: "Kryolan", img: kryolan },
    { name: "Sephora", img: sephora },
  ];

  return (
    <div className="about-container">
      <h1>About Our Service</h1>
      <p>
        We don’t just apply makeup — we create experiences. Whether it’s your big
        day, a glamorous party, or a professional shoot, our team ensures you look
        and feel your absolute best.
      </p>

      <h2 className="team-title">Meet Our Artists</h2>
      <div className="team-grid">
        {team.map((member, index) => (
          <div key={index} className="team-member">
            <img src={member.img} alt={member.name} />
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </div>
        ))}
      </div>

      {/* Products Section */}
      <div className="products-section">
        <h2 className="products-title">Products We Use</h2>
        <div className="products-grid">
          {products.map((product, index) => (
            <div key={index} className="product-logo">
              <img src={product.img} alt={product.name} />
              <p>{product.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
