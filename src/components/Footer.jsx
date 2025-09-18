import {
    FaFacebook,
    FaInstagram,
    FaWhatsapp,
    FaYoutube,
} from "react-icons/fa";

function Footer() {
    return (
        <footer id="footerd">
            <div className="mycondiv">
                <h2>JUEM</h2>
                <p>We provide beautiful spaces for your special moments from birthdays to weddings making your celebrations stress-free and memorable.</p>
            </div>
            <div className="soclass">
                <h3>Contact us</h3>
                <div className="socialMedia">
                    <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="iconssocial">
                        <FaFacebook size={40} color="blue" />
                    </a>
                    <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="iconssocial">
                        <FaInstagram size={40} color="violet" />
                    </a>
                    <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="iconssocial">
                        <FaWhatsapp size={40} color="green" />
                    </a>
                    <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="iconssocial">
                        <FaYoutube size={40} color="red" />
                    </a>
                </div>
            </div>
            <p className="paracopy">&copy; All rights are reserved</p>
        </footer>
    );
}

export default Footer;
