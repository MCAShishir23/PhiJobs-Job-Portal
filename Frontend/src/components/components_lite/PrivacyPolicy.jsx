import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const PrivacyPolicy = () => {
  const slides = [
    {
      title: "Introduction",
      content:
        "This Privacy Policy outlines how we collect, use, and protect your information when you visit our job portal website.",
      img: "https://media.istockphoto.com/id/1394654954/photo/real-estate-seller-showing-a-house.jpg?s=2048x2048&w=is&k=20&c=2qGl0Sa-o-dfzOwITwcHbGnoxyVI_S7AG9ZggQ_Okxo=",
    },
    {
      title: "Information We Collect",
      content: `Personal Information: Name, Email, Phone, Resume/CV
Usage Data: IP address, Browser type, Pages visited, Time spent`,
      img: "https://media.istockphoto.com/id/654111998/photo/great-leaders-inspire-greatness-in-others.jpg?s=2048x2048&w=is&k=20&c=RNztx3NRfRRz5weYjE2-cT_8N5-aCtk17PFEzCyyTXc=",
    },
    {
      title: "How We Use Your Information",
      content: `To provide services, notify changes, participate in features, customer support, analytics, monitoring usage, detect & prevent issues.`,
      img: "https://media.istockphoto.com/id/2171027324/photo/happy-couple-and-their-real-estate-agent-using-touchpad-while-looking-for-a-new-home.jpg?s=2048x2048&w=is&k=20&c=2Wj9Ih3svOLfXEao2Yyll9B-X78SSci0-OSbnbHuQIg=",
    },
    {
      title: "Data Security & Rights",
      content: `We implement strict security measures. Users can access, correct, or delete their personal data.`,
      img: "https://media.istockphoto.com/id/1502935719/photo/communication-people-planning-and-with-tablet-together-in-their-modern-workplace-for-support.jpg?s=2048x2048&w=is&k=20&c=n08j0P6-QwVdfq0GMeXZoWw9SgeF6XXl0A6kjObKV3s=",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    vertical: true,
    verticalSwiping: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 10000, // 10 seconds
    pauseOnHover: true,
    arrows: false,
    adaptiveHeight: false,
  };

  return (
    <div className="w-full h-screen bg-gray-100">
      <h1 className="text-5xl font-bold text-center text-gray-800 py-8">
        Privacy Policy
      </h1>

      <Slider {...settings} className="h-full">
        {slides.map((slide, idx) => (
          <div key={idx} className="w-full h-screen flex flex-col md:flex-row items-center justify-center gap-8 px-4 md:px-16">
            <img
              src={slide.img}
              alt={slide.title}
              className="w-full md:w-1/2 h-96 md:h-full object-cover rounded-2xl shadow-xl"
            />
            <div className="md:w-1/2 space-y-6">
              <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">{slide.title}</h2>
              <p className="text-gray-600 text-lg whitespace-pre-line">{slide.content}</p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default PrivacyPolicy;
