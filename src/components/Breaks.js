import React from "react";

function Breaks({ count }) {
  const breaks = Array(count).fill(
    <br className="d-none d-lg-block d-md-block" />
  );
  return <React.Fragment>{breaks}</React.Fragment>;
}

export default Breaks;
