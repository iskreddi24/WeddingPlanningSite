import {
    FaFacebook,
    FaInstagram,
    FaWhatsapp,
    FaYoutube,
} from "react-icons/fa";

function Footer() {
    const handleEmail=()=>{
        alert("you are subscribed to our ")
    }
    return (
        <footer id="footerd">
            <div className="mycondiv">
                <h2 style={
                    {
                        color: "gold"
                    }
                }><i>JUEYM</i></h2>
                <p><i>We provide beautiful spaces for your special moments from birthdays to weddings making your celebrations stress-free and memorable.</i></p>
            </div>

            <div>
                <label
                    htmlFor="emailsubc"
                    style={{ color: "violet", margin: "30px" }}
                >
                   <h3><i> SUBSCRIBE US</i></h3>
                </label>
                <br />
                <input id="emailsubc" type="email" placeholder="Enter your email" />
                <button className="subbtn" onClick={handleEmail}>Subscribe</button>
            </div>


            <div className="soclass">
                <h3><i style={{
                    color: "rebeccapurple"
                }}>FOLLOW US</i></h3>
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
            <div>
                <h3><i style={{
                    color: "green"
                }}>CALL US</i></h3>
                <p style={{
                    color: "red",
                    fontSize: "20px"
                }}>(02) 9062 3226</p>
            </div>
            <p className="paracopy">&copy; All rights are reserved</p>
        </footer>
    );
}

export default Footer;
