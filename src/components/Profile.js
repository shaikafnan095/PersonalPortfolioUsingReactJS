import React from "react";
import profile from "../assests/profile.jpeg";
import facebook from "../assests/facebook.png";
import instagram from "../assests/instagram.png";
import link from "../assests/link.png";
import Breaks from "./Breaks";
import mail from "../assests/mail.png";
import css from "../css/Profile.css";
import resume from "../assests/reflect.png";
function Profile() {
  return (
    <React.Fragment>
      <div id="profile" style={css}>
        <center>
          <div className="container-fluid bg-light">
            <Breaks count={6} />
            <div className="mx-5 text-center" id="projects">
              MY PROFILE
            </div>
            <div className="row my- flex-column-reverse flex-lg-row flex-md-row">
              <div className="col my-5">
                <div className="fs-1 fs-sm-6 fs-md-3 text-dark fw-bolder">
                  Hi There,
                </div>
                <div className="fs-1 fs-sm-6 fs-md-3 text-dark fw-bolder">
                  I'm Afnan <div className="text-secondary d-inline">Naik</div>
                </div>
                <div className="fs-6 fs-sm-6 fs-md-6 text-dark">
                  I Am Into
                  <div className="d-inline text-danger"> Web Development</div>
                </div>
                <a href={resume} download className="btn bg-light border-0">
                <button
                  className="btn btn-outline-secondary mt-4 rounded-pill px-4 border-1 gap-2 d-flex align-items-center justify-content-center"
                >
                    About me <i className="fas fa-download"></i>
                </button>
                  </a>
                  <br />
                <br />
                <div className="btn-group gap-3 social-group">
                  <a
                    href="-----------------------------------------"
                    className="btn rounded-pill btn-secondary f border-0"
                  >
                    <img src={facebook} alt="" />
                  </a>
                  <a
                    href="----------------------------------"
                    className="btn rounded-pill btn-secondary i border-0"
                  >
                    <img src={instagram} alt="" />
                  </a>
                  <a
                    href=""
                    className="btn rounded-pill btn-secondary l border-0"
                  >
                    <img src={link} alt="" />
                  </a>
                  <a
                    href=""
                    className="btn rounded-pill btn-secondary m border-0"
                  >
                    <img src={mail} alt="" />
                  </a>
                </div>
              </div>
              <div className="col my-5">
                <img
                  src={profile}
                  alt=""
                  className="shadow shadow-lg pavan-img"
                />
              </div>
            </div>
            {/* <Breaks count={10}/> */}
          </div>
        </center>
      </div>
    </React.Fragment>
  );
}

export default Profile;
