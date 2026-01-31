import { useState } from "react"; //hooks-useState

export default function Form(props) {
  const uppercaseClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("converted to uppercase!" , "success");
  }

  const lowercaseClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
     props.showAlert("converted to Lowercase!" , "success");
  }

  const clearTextClick = () => {
    let newText = " ";
    setText(newText);
     props.showAlert("Clear the text!" , "success");
  }
  const removespaceClick= () => {
    let newText = text.replace(/\s+/g, " ").trim();
    setText(newText);
     props.showAlert("Remove extra space!" , "success");
  }

  const handleOnChange = (event) => {
    setText(event.target.value)
  }

  const [text, setText] = useState("");
  return (
    <>
      <div className="container" style={{ backgroundColor: props.mode === "dark" ? "#0e2842" : "white" }}>
        <h1 style={{ backgroundColor: props.mode === "dark" ? "#0e2842" : "white", color: props.mode === 'dark' ? 'white' : '#0e2842' }}>{props.heading}</h1>

        <div className="mb-3">
          <textarea
            className="form-control"
            id="box"
            value={text}
            onChange={handleOnChange}
            rows="8"
            placeholder="Enter your text here"
            style={{ backgroundColor: props.mode === "dark" ? "#3a5e82" : "white", color: props.mode === 'dark' ? 'white' : '#0e2842' }}
          ></textarea>
        </div>

        <button className="btn btn-primary mx-2" onClick={uppercaseClick} >
          Convert to Uppercase
        </button>

        <button className="btn btn-primary mx-2" onClick={lowercaseClick}>
          Convert to Lowercase
        </button>

        <button className="btn btn-primary mx-2" onClick={clearTextClick} >
          Clear
        </button>

        <button className="btn btn-primary " onClick={removespaceClick} >
          Remove space
        </button>
      </div>

      <div className="container my-3" style={{ backgroundColor: props.mode === "dark" ? "#0e2842" : "white" ,color: props.mode === 'dark' ? 'white' : '#0e2842'}} >
        <h1>Text Summery</h1>
        <p>
  {text.trim()
  ? text.trim().split(/\s+/).length
  : 0} words and {text.replace(/\s/g, "").length} characters
</p>

        <p>{0.008 * text.split(" ").length} Minutes read</p>
        <h2>Preview</h2>
        <p>{text}</p>
      </div>
    </>
  );
}
