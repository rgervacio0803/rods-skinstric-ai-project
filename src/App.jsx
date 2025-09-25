import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Slide1 from "./slides/Slide1";
import Slide2 from "./slides/Slide2";
import Slide3 from "./slides/Slide3";
import Slide4 from "./slides/Slide4";


export default function App() {
  return (
    <Router>
      <div style={{ minHeight: "100vh", background: "#FCFCFC" }}>
        <Header />
        <Routes>
          <Route path="/" element={<Slide1 />} />
          <Route path="/slide1" element={<Slide1 />} />
          <Route path="/slide2" element={<Slide2 />} />
          <Route path="/slide3" element={<Slide3 />} />
          <Route path="/slide4" element={<Slide4 />} />
        </Routes>
      </div>
    </Router>
  );
}
