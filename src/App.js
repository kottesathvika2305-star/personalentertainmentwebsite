import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home1 from "./pages/Home1";
import Home2 from "./pages/Home2";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Genre from "./pages/Genre";
import Language from "./pages/Language";
import Movies from "./pages/Movies";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home1 />} />
        <Route path="/home2" element={<Home2 />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/genre" element={<Genre />} />
        <Route path="/language" element={<Language />} />
        <Route path="/movies" element={<Movies />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;