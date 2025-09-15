import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Landing from "./Pages/Landing";
import Register from "./Pages/Register";
import Verification from './Pages/Verification';
import Login from "./Pages/Login";
import Home from "./Pages/Home"; 
import ContactUsPage from "./Pages/ContactUs";
import Price from "./Pages/Price"
import { ThemeProvider } from './Components/ThemeProvider';
import PrivacyPolicy from "./Pages/PrivacyPolicy";
import Terms from "./Pages/Terms";
import About from "./Pages/About";


function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/Landing" element={<Landing />} />
          <Route path="/Register" element={<Register />} />
          <Route path="/Verification" element={<Verification />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/" element={<Home />} />
          <Route path="Contact" element={< ContactUsPage/>} />
          <Route path="Price" element={< Price/>} />
          <Route path="Privacy" element={< PrivacyPolicy/>} />
          <Route path="Terms" element={< Terms />} />
          <Route path="About" element={< About />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;