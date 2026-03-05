import React from "react";
import TodayTasks from "./components/TodayTasks";
import "./styles/dashboard.css";

function App() {
  return (
    <div className="dashboard-container">
      <TodayTasks />
    </div>
  );
}

export default App;