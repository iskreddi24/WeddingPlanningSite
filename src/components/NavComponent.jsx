import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FaBeer,
  FaHome,
  FaUser,
  FaInfoCircle,
  FaBlog,
  FaEnvelope
} from "react-icons/fa";

function NavComponent() {
  const arr = [
    <FaBeer size={40} color="orange" key="beer" />,
    <FaHome size={40} color="blue" key="home" />,
    <FaUser size={40} color="green" key="user" />
  ];

  const [index, setIndex] = useState(0);
  const [showLocations, setShowLocations] = useState(false);

  const handleImg = () => {
    const nextIndex = (index + 1) % arr.length;
    setIndex(nextIndex);
  };

  return (
    <header className="headnumb">
      <nav className="navbar">
        <div className="myLogoClass" onClick={handleImg}>
          {arr[index]}
        </div>

        <div className="logo">
          <h3><i>JUEYM</i></h3>
        </div>

        <div className="nav-links">
          <Link to="/"><FaHome size={20} style={{ marginRight: "5px" }} className="linknav" />Home</Link>
          <Link to="/about"><FaInfoCircle size={20} style={{ marginRight: "5px" }} className="linknav" />About</Link>
          <Link to="/blog"><FaBlog size={20} style={{ marginRight: "5px" }} className="linknav" />Blog</Link>

          {/* Contact with dropdown */}
          <div
            className="dropdown"
            onMouseEnter={() => setShowLocations(true)}
            onMouseLeave={() => setShowLocations(false)}
          >
            <Link to="/contact">
              <FaEnvelope size={20} style={{ marginRight: "5px" }} className="linknav" />
              Contact
            </Link>

            {showLocations && (
              <div className="dropdown-menu">
                <Link to="/vijayawada">Vijayawada</Link>
                <Link to="/hyderabad">Hyderabad</Link>
                <Link to="/tirupati">Tirupathi</Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default NavComponent;
