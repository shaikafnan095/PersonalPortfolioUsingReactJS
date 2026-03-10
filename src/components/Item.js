import React, { Component } from "react";
class Item extends Component {
  constructor() {
    super();
    this.skills = [
      {
        head: "Programming Languages",
        body: "I am a versatile software developer with a strong foundation in a variety of programming languages, including C, C++, JavaScript, PHP, Java, and Python. My experience spans across multiple paradigms, from low-level memory management in C and C++ to full-stack web development with JavaScript and PHP. I'm skilled in creating efficient, high-performance applications, leveraging the unique strengths of each language. Whether I'm building dynamic web interfaces with JavaScript, back-end solutions with PHP, or tackling complex algorithmic challenges in Python and Java, I am committed to writing clean, maintainable code that meets project objectives and client needs. My diverse language expertise allows me to choose the best tool for each task, adapt to new environments quickly, and bring a well-rounded approach to every project I undertake",
        head_id: "pr_head",
        body_id: "pr_body",
      },
      {
        head: "Frameworks & Libraries",
        body: "I have a strong command of several powerful frameworks and libraries, including Bootstrap, React, jQuery, and Angular, which I use to build responsive, interactive, and user-friendly web applications. My expertise with Bootstrap allows me to create visually appealing and mobile-first designs efficiently, while my experience with React enables me to develop dynamic, component-based UIs with optimized performance. Additionally, I leverage jQuery for streamlined DOM manipulation and animations, and I utilize Angular for robust, scalable applications with complex data handling. By combining these tools, I am able to create well-structured, maintainable applications tailored to client needs and industry standards.",
        head_id: "fl_head",
        body_id: "fl_body",
      },
      {
        head: "Technologies & Tools",
        body: "I have hands-on experience with essential web technologies and tools, including HTML, CSS, MySQL, phpMyAdmin, API handling, and Figma. My skills in HTML and CSS allow me to create well-structured, visually appealing websites with responsive designs. With MySQL and phpMyAdmin, I efficiently manage databases, perform complex queries, and handle data storage and retrieval. I also have experience with small API integrations, enabling seamless data flow between applications. Additionally, I use Figma for collaborative UI/UX design, which helps me develop intuitive interfaces that align with client visions. This blend of design and development skills allows me to build robust and user-centric web applications",
        head_id: "t_head",
        body_id: "t_body",
      },
      {
        head: "Additional Skills",
        body: "n addition to my technical abilities, I bring a range of valuable soft skills, including strong leadership qualities, critical thinking, and problem-solving abilities. My experience in team settings has developed my leadership skills, enabling me to guide projects effectively and foster collaboration among team members. I approach challenges with a critical mindset, analyzing complex issues to devise innovative and efficient solutions. My background in design enhances my ability to create user-friendly interfaces and ensures that both functionality and aesthetics are prioritized. These additional skills complement my technical expertise, allowing me to deliver well-rounded, impactful solutions in every project.",
        head_id: "a_head",
        body_id: "a_body",
      },
    ];
  }
  render() {
    return (
      <div className="accordion">
        {this.skills.map((data) => (
          <div className="accordion-item">
            <div className="accordion-header" id={data.head_id}>
              <button
                className="accordion-button bg-light"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#${data.body_id}`}
                aria-expanded="true"
                aria-controls={data.body_id}
              >
                {data.head}
              </button>
            </div>
            <div
              className="collapse"
              data-bs-parent={`#${data.head_id}`}
              id={data.body_id}
            >
              <div className="accordion-body">{data.body}</div>
            </div>
          </div>
        ))}
      </div>
    );
  }
}

export default Item;
