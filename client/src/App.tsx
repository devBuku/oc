import { Routes, Route } from "react-router";
import Landing from "./pages/Landing";
import Room from "./pages/Room";
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/room" element={<Room />} />
    </Routes>
  );
};

export default App;
