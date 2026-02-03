import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import StarshipList from "./components/StarshipList";
import StarshipDetail from "./components/StarshipDetail";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StarshipList />} />
        <Route path="/starship/:id" element={<StarshipDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
