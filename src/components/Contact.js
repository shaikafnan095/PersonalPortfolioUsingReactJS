import React from "react";
import Breaks from "./Breaks";
import Form from "./Form";
import Options from "./Options";
function Contact() {
  return (
    <React.Fragment>
      <div className="conatiner-fluid bg-light m-0 p-0" id="contact">
        <Breaks count={0} />
        <br />
        <br />
      </div>
      <div className="container-fluid bg-dark text-light">
        <div className="conatiner">
          <div className="text-center" id="projects">
            CONTACT ME
          </div>
          <br />
          <br />
          <div className="lead fs-6 text-light mx-5  fw-5">
            Do you have a project you would like me to work on ? In below Feilds
          </div>
          <br />
          <div className="container">
            <div className="row d-flex flex-column flex-lg-row flex-md-row">
              <div className="col">
                <div className="card border-0 bg-dark">
                  <div className="card-header text-light border-0">
                    Front-End
                  </div>
                  <div className="card-body">
                    <ul className="d-flex flex-column gap-3">
                      <li>
                        <a
                          href="#skills"
                          className="text-light a-tag link-secondary"
                        >
                          HTML
                        </a>
                      </li>
                      <li>
                        <a
                          href="#skills"
                          className="text-light a-tag link-secondary"
                        >
                          CSS
                        </a>
                      </li>
                      <li>
                        <a
                          href="#skills"
                          className="text-light a-tag link-secondary"
                        >
                          jAVA SCRIPT
                        </a>
                      </li>
                      <li>
                        <a
                          href="#skills"
                          className="text-light a-tag link-secondary"
                        >
                          REACT JS
                        </a>
                      </li>
                      <li>
                        <a
                          href="#skills"
                          className="text-light a-tag link-secondary"
                        >
                          FIGMA UI/UX
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col">
                <div className="card border-0 bg-dark">
                  <div className="card-header text-light border-0">
                    Back-End
                  </div>
                  <div className="card-body">
                    <ul className="d-flex flex-column gap-3 text-start">
                      <li>
                        <a
                          href="#skills"
                          className="text-light a-tag link-secondary"
                        >
                          PHP
                        </a>
                      </li>
                      <li>
                        <a
                          href="#skills"
                          className="text-light a-tag link-secondary"
                        >
                          JAVA SCRIPT
                        </a>
                      </li>
                      <li>
                        <a
                          href="#skills"
                          className="text-light a-tag link-secondary"
                        >
                          JQUERY
                        </a>
                      </li>
                      <li>
                        <a
                          href="#skills"
                          className="text-light a-tag link-secondary"
                        >
                          MYSQL
                        </a>
                      </li>
                      <li>
                        <a
                          href="#skills"
                          className="text-light a-tag link-secondary"
                        >
                          PHP MY ADMIN
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <hr />
            <div className="row d-flex flex-column flex-lg-row flex-md-row">
              <div className="col">
                <Form />
              </div>
              <div className="col">
                <Options />
              </div>
            </div>
          </div>
          <br />
          <br />
          <br />
          <br />
          <br />
        </div>
      <div className="footer container-fluid shadow-lg shadow-light p-2 border-2 border-light bg-secondary rounded w-sm-25 w-50 text-center text-light">
        <div className="text-light">
        pavan's portfolio  &copy;  2025
        </div>
      </div>
        <br />
      </div>
    </React.Fragment>
  );
}

export default Contact;
