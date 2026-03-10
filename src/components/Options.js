import React from "react";
import facebook from "../assests/facebook.png";
import instagram from "../assests/instagram.png";
import link from "../assests/link.png";
import mail from "../assests/mail.png";

function Options() {
  return (
    <React.Fragment>
      <br />
      <hr className="d-sm-block d-lg-none" />
      <br />
      <div className="container">
        <div className="h5 text-light text-center">More Options to Contact</div>
        <br />
        <center>
          <div className="btn-group gap-3 social-group">
            <a
              href="----------------------------------"
              className="btn rounded-pill btn-secondary f border-0"
            >
              <img src={facebook} alt="" />
            </a>
            <a
              href="------------------------------"
              className="btn rounded-pill btn-secondary i border-0"
            >
              <img src={instagram} alt="" />
            </a>
            <a
              href="https://www.linkedin.com/in/pavan-naik-835a36393/"
              className="btn rounded-pill btn-secondary l border-0"
            >
              <img src={link} alt="" />
            </a>
            <a
              href="mailto:pavannaik1789@gmail.com"
              className="btn rounded-pill btn-secondary m border-0"
            >
              <img src={mail} alt="" />
            </a>
          </div>
        </center>
      </div>
    </React.Fragment>
  );
}

export default Options;
