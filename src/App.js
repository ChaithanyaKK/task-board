import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Board from "./pages/Board";

function App() {
  return (
    <BrowserRouter>
      <Routes>
  <Route path="/" element={<Signup />} />
  <Route path="/signup" element={<Signup />} />
  <Route path="/login" element={<Login />} />
  <Route path="/board" element={<Board />} />
</Routes>

    </BrowserRouter>
  );
}

export default App;
