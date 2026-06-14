import React, { useState } from "react";
import { data } from "../restApi.json";
import { Link } from "react-scroll";
import { GiBottomRight3DArrow, GiHamburgerMenu } from "react-icons/gi";
const Navbar = () => {

  let navStyale={
    "border-bottom":"2px solid gray",
  };

  let linksStyel={
    position:"absolute",
    right:"50px",
  }

  const [show, setShow] = useState(false);
  return (
    <>
      <nav style={navStyale}>
        <div className="logo">R-Restaurunt</div>
        <div className={show ? "navLinks showmenu" : "navLinks"} style={linksStyel}>
          <div className="links">
            {data[0].navbarLinks.map((element) => (
              <Link
                to={element.link}
                spy={true}
                smooth={true} 
                duration={500}
                key={element.id}
              >
                {element.title}
              </Link>
            ))}
          </div>
        </div>

        <div className="hamburger" onClick={()=> setShow(!show)}>
                <GiHamburgerMenu/>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
