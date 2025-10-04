import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// ✅ Import all logos from src/assets
import hclLogo from "../../assets/hclLogo.png";
import heroLogo from "../../assets/heroLogo.png";
import ktmLogo from "../../assets/ktmLogo.png";
import raymondLogo from "../../assets/raymondLogo.png";
import tcsLogo from "../../assets/tcsLogo.png";
import wiproLogo from "../../assets/wiproLogo.png";

const OurPartners = () => {
  // Logos array
  const logos = [wiproLogo, hclLogo, heroLogo, ktmLogo, raymondLogo, tcsLogo];

  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 4 } },
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="partners-section" style={{ padding: "50px 20px", background: "#f9fafb" }}>
      <h2
        style={{
          textAlign: "center",
          fontSize: "32px",
          marginBottom: "30px",
          fontWeight: "bold",
          color: "#333",
        }}
      >
        🌍 Our Partners
      </h2>

      <Slider {...settings}>
        {logos.map((logo, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "120px",
              padding: "10px",
            }}
          >
            <img
              src={logo}
              alt={`Partner Logo ${i + 1}`}
              loading="lazy"
              style={{
                maxHeight: "100px",
                maxWidth: "150px",
                objectFit: "contain",
                transition: "transform 0.3s ease-in-out",
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default OurPartners;
