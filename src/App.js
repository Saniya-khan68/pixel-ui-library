 import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import NavbarDemo from "./components/Navbar";
import ButtonDemo from "./components/Button";
import FormDemo from "./components/Form";
import FooterDemo from "./components/Footer";
import TableDemo from './components/Table';
import ImageDemo from './components/Image';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/components/navbar" element={<NavbarDemo />} />
        <Route path="/components/button" element={<ButtonDemo />} />
        <Route path="/components/form" element={<FormDemo />} />
        <Route path="/components/footer" element={<FooterDemo />} />
        <Route path="/components/table" element={<TableDemo />} /> 
        <Route path="/components/image" element={<ImageDemo />} /> {/* ✅ Fixed path */}
      </Routes>
    </Router>
  );
}

export default App;
