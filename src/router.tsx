import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import KinyarwandaApp from "./page/HomePage";
import KinyarwandaLearning from "./page/lesson";

const AppRouter = () => (
  <Router>
    <Routes>
      <Route path="/" element={<KinyarwandaApp />} />
      <Route path="/lesson" element={<KinyarwandaLearning />} />
    </Routes>
  </Router>
);

export default AppRouter;
