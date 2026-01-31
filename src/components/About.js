 import { useState } from "react";

export default function About(props) {
  const [myStyle, setMyStyle] = useState({
    color: "black",
    backgroundColor: "white",
  });

  const [btnText, setBtnText] = useState("Enable Dark Mode");

  const toggleStyle = () => {
    if (myStyle.color === "black") {
      setMyStyle({
        color: "white",
        backgroundColor: "black",
        border: "1px solid white",
      });
      setBtnText("Enable Light Mode");
    } else {
      setMyStyle({
        color: "black",
        backgroundColor: "white",
      });
      setBtnText("Enable Dark Mode");
    }
  };

  return (
    <div
      className="container my-3"
      style={{
        ...myStyle,
        backgroundColor: props.mode === "dark" ? "#0e2842" : "white",
      }}
    >
      <h1>About Us</h1>

      <div className="accordion" id="accordionExample">
        {[1, 2, 3].map((num) => (
          <div className="card" key={num} style={myStyle}>
            <div className="card-header">
              <h5 className="mb-0">
                <button
                  className="btn btn-link"
                  data-toggle="collapse"
                  data-target={`#collapse${num}`}
                >
                  Collapsible Group Item #{num}
                </button>
              </h5>
            </div>
            <div
              id={`collapse${num}`}
              className="collapse"
              data-parent="#accordionExample"
            >
              <div className="card-body" style={myStyle}>
                This is sample content for item {num}.
              </div>
            </div>
          </div>
        ))}
      </div>

      <button onClick={toggleStyle} className="btn btn-primary my-3">
        {btnText}
      </button>
    </div>
  );
}
