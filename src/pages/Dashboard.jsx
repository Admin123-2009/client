import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";
import AddHabit from "../components/AddHabit";
import HabitCard from "../components/HabitCard";
import ProgressCard from "../components/ProgressCard";

import "../styles/Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="dashboard-main">
        <DashboardHeader />

        <AddHabit />

        <h2 className="section-title">Today's Habits</h2>

        <HabitCard habit="Drink 2L Water" />
        <HabitCard habit="Exercise 30 Minutes" />
        <HabitCard habit="Read 20 Pages" />

        <div className="progress-grid">
          <ProgressCard
            title="🔥 Current Streak"
            value="5 Days"
          />

          <ProgressCard
            title="✅ Completed"
            value="2 / 3"
          />
        </div>
      </main>
    </div>
  );
}

export default Dashboard;