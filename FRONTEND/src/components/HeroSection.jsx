import React from "react";
import Navbar from "./Navbar";

const HeroSection = () => {

  let imgStyle = {
    "border-radius":"5%",
  };
  let fontStyle={
    "font-size":"120px",
    "font-family":"Times New Roman",
  }

  let leafStyle = {
    "width":"350px",
    "height":"250px",
  }

  return (
    <>
    <Navbar />
    <section className="heroSection" id="heroSection">
      <div className="container">
        <div className="banner">
          <div className="largeBox">
            <h1 className="title" style={fontStyle}>Authentic</h1>
          </div>
          <div className="combined_boxes">
            <div className="imageBox">
              <img src="https://res.cloudinary.com/dgyhpayic/image/upload/q_auto/f_auto/v1781362114/hero1_riqyt9.jpg" alt="hero" style={imgStyle} />
            </div>
            <div className="textAndLogo">
              <div className="textWithSvg">
                <h1 className="title" style={fontStyle}>Gujarati</h1>
              </div>
                <img src="https://res.cloudinary.com/dgyhpayic/image/upload/v1781414501/leaf_vlnnc9.png" alt="leaf" style={leafStyle}/>
            </div>
          </div>
        </div>
        <div className="banner">
          <div className="imageBox">
            <img src="https://res.cloudinary.com/dgyhpayic/image/upload/q_auto/f_auto/v1781362115/hero2_g3a66l.jpg" alt="hero" style={imgStyle} />
          </div>
          <h1 className="title dishes_title" style={fontStyle}>Flavors</h1>
        </div>
      </div>
    </section>
    </>
  );
};

export default HeroSection;
