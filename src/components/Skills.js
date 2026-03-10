import React from "react";
import Item from "./Item";
import Breaks from "./Breaks";

function Skills() {
  return (
    <React.Fragment>
      <div className="container-fluid bg-light" id="skills">
        <Breaks count={10} />
        <div className="mx-5 text-center" id="projects">
          MY SKILLS
        </div>
        <br />
        <div className="container">
          <Item />
        </div>
      </div>
    </React.Fragment>
  );
}

export default Skills;
