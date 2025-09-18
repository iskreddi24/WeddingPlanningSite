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
          <FaHome size={40} color="blue" />
        </div>

        <div className="nav-links">
          <Link to="/"><FaHome size={20} style={{ marginRight: "5px" }} />Home</Link>
          <Link to="/about"><FaInfoCircle size={20} style={{ marginRight: "5px" }} />About</Link>
          <Link to="/blog"><FaBlog size={20} style={{ marginRight: "5px" }} />Blog</Link>
          <Link to="/contact"><FaEnvelope size={20} style={{ marginRight: "5px" }} />Contact</Link>
        </div>
      </nav>
    </header>
  );
}

export default NavComponent;