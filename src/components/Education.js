import React from "react";
import Breaks from "./Breaks";

function Education() {
  return (
    <React.Fragment>
      <div className="container-fluid bg-light " id="education">
        <Breaks count={5} />
        <div className="container">
          <div id="projects" className="text-center">
            MY EDUCATION
          </div>
          <br />

          <div className="row d-flex flex-column flex-lg-row flex-md-row">
            <div className="col my-4">
              <div className="card">
                <div className="card-header fs-4 text-center">I - X (AP SSC)</div>
                <div className="card-body text-muted">
                  <div className="fw-bold">Address :</div>
                  <div className="card-content mx-2">
                    4th Cross Rd,
                    <br /> Moragudi,
                    <br /> Ramireddipalle,
                    <br /> 1st Stage,
                    
                    <br /> Jammalamadugu,
                    <br /> Mylavaram 516433
                  </div>
                </div>
                <div className="card-footer fs-5 text-center">
                  MJPAPBCWR School
                </div>
              </div>
            </div>
            <div className="col my-4">
              <div className="card text-white bg-secondary">
                <div className="card-header text-center fs-4 border-light">
                  XI - XIII (DIPLOMA)
                </div>
                <div className="card-body">
                  <div className="fw-bold">Address :</div>
                  <div className="mx-2">
                    C67P+J7W,
                    
                    <br /> Bakarapuram,
                    <br /> Gangi Reddy Hospital Road,
                    <br /> Loyola Polytechnic college(516390),
                    <br /> Pulivendula,
                    <br /> Andhra Pradesh 
                  </div>
                </div>
                <div className="card-footer border-light text-center fs-5">
                  Loyola Polytechnic College
                </div>
              </div>
            </div>
            <div className="col my-4">
              <div className="card bg-dark text-light">
                <div className="card-header fs-4 text-center border-light">
                  Btech
                </div>
                <div className="card-body">
                  <div className="fw-bold">Address :</div>
                  <div className="mx-2">
                    Jawaharlal Technological University College of Engineering Anantapur(515002),
                    
                    
                    <br /> Kamalanagar,
                    <br /> Sir Mokshagundam Vishveshwariah Road,
                  
                    <br />
                    Anantapuramu,
                    <br /> Andhra Pradesh 
                  </div>
                </div>
                <div className="card-footer text-center fs-5  border-light">
                  JNTUA College of Engineering
                </div>
              </div>
            </div>
          </div>
        </div>
        <Breaks count={10} />
      </div>
    </React.Fragment>
  );
}

export default Education;
