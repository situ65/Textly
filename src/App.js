import { useState } from 'react';
import "./App.css";
//import About from "./components/About";
import Alert from "./components/Alert";
import Form from "./components/Form";
import Navbar from "./components/Navbar";

// import {
//   BrowserRouter as Router,

//   Route,
//   Routes,
// } from "react-router-dom";


function App() {
  const [mode, setMode] = useState("light");
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };

  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "#0e2842";
      showAlert("Dark mode has been enabled", "success");

    } else {
      setMode("light");
      document.body.style.backgroundColor = "white";
      showAlert("Light mode has been enabled", "success");
    }
  };//for dark mode

  return (
    <>
      {/* <Router> */}
        <Navbar title="Textly" aboutText="About" mode={mode} toggleMode={toggleMode} />
        <Alert alert={alert} />
        {/* <div className="container my-3"> */}

        {/* <Routes> */}

          {/* <Route path="/" element={ */}
            <Form showAlert={showAlert}
            heading="Add any text in your choice"
            mode={mode} />
            {/* }  */}
            {/* /> */}

          {/* <Route path="/about" element={<About />} /> */}

        {/* </Routes>
      </Router> */}

    </>
  );
}

export default App;
