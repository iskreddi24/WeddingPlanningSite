import { Link } from "react-router-dom";
import { useState } from "react";
import './stylefun.css';

import Anniversary from "./Anniversary";
import Birthday from "./Birthday";
import HalfSaree from "./HalfSaree";
import Wedding from "./Wedding";

function InnerCompo() {
    const [currentPage, setCurrentPage] = useState(null);

    const renderPage = () => {
        switch (currentPage) {
            case 'anniversary':
                return <Anniversary />;
            case 'birthday':
                return <Birthday />;
            case 'halfsaree':
                return <HalfSaree />;
            case 'wedding':
                return <Wedding />;
            default:
                return <Anniversary />;
        }
    };

    return (
        <div>
            <nav className="fun-navbar">
                <h2 className="fun-title">Our Services</h2>
                <ul className="fun-menu">
                    <li><button onClick={() => setCurrentPage('anniversary')} className="buttonnamef">Anniversary</button></li>
                    <li><button onClick={() => setCurrentPage('birthday')}>Birthday</button></li>
                    <li><button onClick={() => setCurrentPage('halfsaree')}>Half Saree</button></li>
                    <li><button onClick={() => setCurrentPage('wedding')}>Wedding</button></li>
                </ul>
            </nav>

            { }
            {renderPage()}
        </div>
    );
}

export default InnerCompo;