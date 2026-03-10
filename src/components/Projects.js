import React from "react";
import Breaks from "./Breaks";
import reflect from "../assests/reflect.png";
import smart from "../assests/smartlearn.png";
import css from "../css/Project.css";
import apple_ from '../assests/apple.png';
import netflix_ from '../assests/netflix.png'
function Projects() {
  const apple = "The Apple UI Clone is a front-end project that replicates the visually appealing and user-friendly interface of Apple's official website. Built using HTML, CSS, and Bootstrap, this project aims to emulate Apple's clean, minimalist design and responsive layout. It features a navigation menu, hero sections, product showcases, and a footer, all crafted with attention to detail to match Apple's design language. The responsive framework ensures seamless adaptability across devices, making the interface accessible on desktops, tablets, and smartphones. This clone serves as a practical demonstration of UI/UX design principles,pixel-perfect layout that prioritizes user experience and aesthetic appeal, focusing on creating a professional, pixel-perfect layout that prioritizes user experience and aesthetic appeal.";
  const SmartLearn =
    "SmartLearn is an online learning platform designed to deliver high-quality educational content across a variety of subjects and skill levels. It offers a user-friendly experience that combines interactive learning modules, live lectures, and practice quizzes to support self-paced learning and skill development. SmartLearn caters to students, professionals, and lifelong learners by providing courses led by experienced educators and industry experts. The platform often includes tracking tools to help users monitor their progress and set personal learning goals. In addition to individual learning, SmartLearn may offer collaborative features like forums, group discussions, and peer reviews to enhance the learning experience.";
  const Reflect =
    "Live chat is a real-time communication tool that allows users to interact instantly with customer support representatives, instructors, or other users. This feature is common on websites, apps, and platforms (like SmartLearn) to provide immediate assistance, answer questions, and offer guidance. In educational platforms, live chat is often used to help learners with course-related queries, technical support, or administrative issues. It enhances user experience by providing timely responses, reducing the need for email exchanges or phone calls. Live chat can also support collaborative learning, enabling students and instructors to discuss topics or troubleshoot issues as they arise. Additionally, live chat often has features like chat history, file sharing, and pre-written responses to streamline communication.";
  const netflix = "The Netflix UI Clone is a front-end project designed to replicate the sleek and intuitive user interface of Netflix. Developed using HTML, CSS, and Bootstrap, this project recreates Netflix's signature design elements, including the dark-themed layout, responsive structure, and interactive components. It features a dynamic navigation bar, hero sections with featured content, horizontally scrollable carousels for showcasing movies or shows, and a footer with essential links. The responsive design ensures a seamless viewing experience across all devices, from desktops to smartphones. This project highlights a strong understanding of modern UI/UX design principles, offering a visually appealing and user-friendly interface while maintaining a professional and polished appearance.";
    const apple_data = (
    <div className="card rounded-3 bg-secondary text-light" style={css}>
      <img className="card-img-top img-fluid rounded-3" src={apple_} alt="" />

      <div className="card-header border-dark fw-5">
        <br />
        Apple.com UI
      </div>
      <div className="card-body">
        <div className="card-title lead">apple.com</div>
        <div className="card-text font-s">{apple}</div>
        <br />
        <a href=""><button className="btn btn-outline-light">Visit Now</button></a>
      </div>
    </div>
  );

  const netflix_data = (
    <div className="card rounded-3 bg-light text-dark" style={css}>
      <img className="card-img-top img-fluid rounded-3" src={netflix_} alt="" />

      <div className="card-header border-dark fw-5">
        <br />
        Netflix.com UI
      </div>
      <div className="card-body">
        <div className="card-title lead">netflix.com</div>
        <div className="card-text font-s">{netflix}</div>
        <br />
        <a href=""><button className="btn btn-outline-dark">Visit Now</button></a>
      </div>
    </div>
  );
  
    const reflect_data = (
    <div className="card rounded-3 bg-none" style={css}>
      <img className="card-img-top img-fluid rounded-3" src={smart} alt="" />

      <div className="card-header border-dark fw-5">
        <br />
        Online Learning Platform
      </div>
      <div className="card-body">
        <div className="card-title lead">SmartLearn</div>
        <div className="card-text font-s">{SmartLearn}</div>
        <br />
        <a href="">
        <button className="btn btn-outline-dark">Visit Now</button>
        </a>
      </div>
    </div>
  );

  const smart_data = (
    <div className="card rounded-3 bg-dark text-light">
      <img className="card-img-top img-fluid rounded-3" src={reflect} alt="" />
      <br />
      <div className="card-header border-light fw-5">Online Live Chat</div>
      <div className="card-body">
        <div className="card-title lead">Reflect</div>
        <div className="card-text font-s">{Reflect}</div>
        <br />
        <a href="">
        <button className="btn btn-outline-light">Visit Now</button>
        </a>
      </div>
    </div>
  );
  return (
    <React.Fragment>
      <div className="container-fluid bg-light">
        <Breaks count={7} />
      </div>
      <div className="container-fluid bg-light" id="project">
        <br />
        <Breaks count={3}></Breaks>
        <div className="mx-5 text-center" id="projects">
          MY PROJECTS
        </div>
        <div className="row d-flex flex-column flex-md-row flex-lg-row align-items-center justify-content-center gap-5">
          <div className="col my-5">
            <div className="container d-flex flex-column gap-3">
              {reflect_data}
            </div>
          </div>
          <div className="col my-5">
            <div className="container d-flex flex-column gap-3">
              {smart_data}
            </div>
          </div>
          <div className="col my-5">
            <div className="container d-flex flex-column gap-3">
              {apple_data}
            </div>
          </div>
        </div>

        <div className="row d-flex flex-column flex-md-row flex-lg-row align-items-center justify-content-center gap-5">
          <div className="col my-5">
            <div className="container d-flex flex-column gap-3">
              {netflix_data}
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}

export default Projects;
