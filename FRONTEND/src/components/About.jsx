import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";

const About = () => {

  let imgStyel={
    "width":"90%",
  };

  let bannerStyle = {
    "padding":"0 5%",
  }

  return (
    <>
      <section className="about" id="about">
        <div className="container" >
          <div className="banner" style={bannerStyle}>
            <div className="top">
              <h1 className="heading">ABOUT US</h1>
              <p>A Legacy of Gujarati Flavors</p>
            </div>
            <p className="mid">
              Experience the authentic taste of Gujarat with traditional recipes crafted from fresh, quality ingredients. From flavorful snacks to wholesome thalis, every dish celebrates our rich culinary heritage. We are dedicated to preserving Gujarati traditions while creating memorable dining experiences. Enjoy the warmth, hospitality, and flavors that make Gujarat truly special.
            </p>
          </div>
          <div className="banner">
            <img src="https://res.cloudinary.com/dgyhpayic/image/upload/q_auto/f_auto/v1781362128/gujarati_thali_png_lusn3d.png" alt="about" style={imgStyel} />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
