import "./App.css";
import React from "react";
import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";

function App() {
  return (
    <React.Fragment>
      <Navbar />
      <Profile />
      <Skills />
      <Projects />
      <Education />
      <Contact />
    </React.Fragment>
  );
}

export default App;
