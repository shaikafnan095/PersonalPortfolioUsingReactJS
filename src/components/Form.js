import React from "react";

function Form() {
  return (
    <React.Fragment>
      <div className="container">
        <div className="h5 text-light text-center">Contact Through Form</div>
        <br />
        <form action="https://api.web3forms.com/submit" method="POST" className="d-flex flex-column gap-2">
        <input type="hidden" name="access_key" value="7dd72522-8430-4182-bcd2-a3d3f6b0ecaf" />
          <input
            type="text"
            name="name"
            id=""
            placeholder="Name"
            className="opacity-25 px-2 py-2"
          />
          <input
            type="text"
            name="email"
            id=""
            className="opacity-25 px-2 py-2"
            placeholder="Email"
          />
          <textarea
            name="message"
            id=""
            className="opacity-25 px-2 py-2"
            placeholder="Description"
          ></textarea>
          <button type="submit" className="btn btn-outline-secondary">
            Submit
          </button>
        </form>
      </div>
    </React.Fragment>
  );
}

export default Form;
