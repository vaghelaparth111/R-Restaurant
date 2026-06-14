import React from "react";
import { data } from "../restApi.json";
const Team = () => {

  let imgStyle = {
    "border-radius" : "50%",
  };

  return (
    <section className="team" id="team">
      <div className="container">
        <div className="heading_section">
          <h1 className="heading">OUR TEAM</h1>
          <p>
            Our passionate team crafts authentic Gujarati flavors with tradition, quality, and heartfelt hospitality.
          </p>
        </div>
        <div className="team_container">
          {data[0].team.map((element) => {
            return (
              <div className="card" key={element.id}>
                <img src={element.image} alt={element.name} style={imgStyle}/>
                <h3>{element.name}</h3>
                <p>{element.designation}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Team;
