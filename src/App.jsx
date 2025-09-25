import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import NavComponent from './components/NavComponent';
import AboutComp from './components/AboutComp';
import BlogComp from './components/BlogComp';
import ContactComp from './components/ContactComp';
import HomeComp from "./components/HomeComp";
import Footer from "./components/Footer";
import Vijayawada from "./locationcon/Vijayawada";
import Hyderabad from "./locationcon/Hyderabad";
import Tirupati from "./locationcon/Tirupati.jsx";
import Bank from "../ReduxBank/Bank.jsx";
import Hydra from "./BankReduxFun/Hydra.jsx";
function App() {
  return (
    <Router>
      <NavComponent />
      <Routes>
        <Route path="/" element={<HomeComp />} />
        <Route path="/about" element={<AboutComp />} />
        <Route path="/blog" element={<BlogComp />} />
        <Route path="/contact" element={<ContactComp />} />
        { }
        <Route path="/vijayawada" element={<Vijayawada />} />
        <Route path="/hyderabad" element={<Hyderabad />} />
        <Route path="/tirupati" element={<Tirupati />} />
        { }
        <Route path="*" element={<HomeComp />} />
      </Routes>
      <Footer />
      {/* <Bank /> */}
      {/* <Hydra /> */}
    </Router>
  );
}

export default App;