import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./componets/Home";
import Login from "./componets/Login";
import Register from "./componets/Register";
import Navbar from "./componets/Navbar";


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
