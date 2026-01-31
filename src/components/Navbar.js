import PropTypes from "prop-types";

// import { Link } from 'react-router-dom';

export default function Navbar(props) {
  return (
    <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
      <button
        className="navbar-toggler"
        type="button"
        data-toggle="collapse"
        data-target="#navbarTogglerDemo01"
        aria-controls="navbarTogglerDemo01"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarTogglerDemo01" >
        <a className="navbar-brand" href="#">
          {props.title}
        </a>
        <ul className="navbar-nav mr-auto mt-2 mt-lg-0">
          <li className="nav-item active">
            <a className="nav-link" href="#">
              Home <span className="sr-only">(current)</span>
            </a>
          </li>
          {/* <li className="nav-item">
            <Link className="nav-link disabled" to="/about">
              {props.aboutText}
            </Link>
          </li> */}

          
          </ul>
          <form className="form-inline my-2 my-lg-0">
            {/* <input
            className="form-control mr-sm-2"
            type="search"
            placeholder="Search"
            aria-label="Search"
          />
          <button className="btn btn-primary my-2 my-sm-0 mx-2" type="submit">
            Search
          </button> */}
            <div className={`form-check form-switch text-${props.mode === 'light' ? '#0e2842' : 'light'}`}>
              <input
                className="form-check-input"
                type="checkbox"
                id="flexSwitchCheckChecked"
                checked={props.mode === "#0e2842"} onChange={props.toggleMode}
              />
              <label
                className={`form-check-label text-${props.mode === "light" ? "#0e2842" : "light"}`}
                htmlFor="flexSwitchCheckChecked"
              >
                Dark Mode Enabled
              </label>
            </div>
          </form>
      </div>
    </nav>
  );
}

Navbar.propTypes = {
  title: PropTypes.string.isRequired,
  aboutText: PropTypes.string,
};

// Navbar.defaultProps = {
//   title :'set title',
//   aboutText : 'set aboutText'
// };
