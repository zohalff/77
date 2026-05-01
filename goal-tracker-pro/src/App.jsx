import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Goals from "./pages/Goals";
import NewGoal from "./pages/NewGoal";
import Categories from "./pages/Categories";
import Settings from "./pages/Settings";
import GoalDetails from "./pages/GoalDetails";
import EditGoal from "./pages/EditGoal";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/goals" element={<Goals />} />
        <Route path="/goals/new" element={<NewGoal />} />

        <Route path="/goals/:id" element={<GoalDetails />} />
        <Route path="/goals/edit/:id" element={<EditGoal />} />

        <Route path="/categories" element={<Categories />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;