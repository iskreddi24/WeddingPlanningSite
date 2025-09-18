import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import NavComponent from './components/NavComponent';
import AboutComp from './components/AboutComp';
import BlogComp from './components/BlogComp';
import ContactComp from './components/ContactComp';
import HomeComp from "./components/HomeComp";
import Footer from "./components/Footer";



function App() {
  return (
    <Router>
      <NavComponent />

      <Routes>
        <Route path="/" element={<HomeComp />} />
        <Route path="/about" element={<AboutComp />} />
        <Route path="/blog" element={<BlogComp />} />
        <Route path="/contact" element={<ContactComp />} />

        {}

        <Route path="*" element={<HomeComp />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;