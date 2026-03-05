import React, { useState } from "react";
import TaskTable from "./TaskTabel";
import tasks from "./data/tasks";
import "../styles/dashboard.css"
import { AiOutlineEye } from "react-icons/ai";
import { IoFilter } from "react-icons/io5";

const TodayTasks = () => {

  const [activeTab, setActiveTab] = useState("todayTasks");

  return (
    <div className="tasks-container">
      <div className="tabs">
        <div
          className={activeTab === "todayTasks" ? "tab active" : "tab"}
          onClick={() => setActiveTab("todayTasks")}
        >
          Today Tasks
        </div>

        <div className="tab">Ongoing</div>

        <div className="tab">Overdue</div>

        <div className="tab">Completed</div>
        <div className="tab">Group Task</div>
        <div className="tab">Review</div>
        <div className="tab">Ongoing With Issue</div>
        <div className="tab">Trashed</div>
        <div className="actionsTop">

          <button className="btn1">
            <IoFilter />
            Filter
          </button>

          <button className="btn1">
            <AiOutlineEye />
            View
          </button>

        </div>
      </div>

      {activeTab === "todayTasks" && (
        <TaskTable tasks={tasks} />
      )}

    </div>
  );
};

export default TodayTasks;



// import React from "react";
// import TaskTable from "./TaskTabel";

// function TodayTasks() {

//   return (

//     <div>

//       <div className="tabs">

//         <span className="active">Today Tasks</span>
//         <span>Ongoing</span>
//         <span>Overdue</span>
//         <span>Scheduled</span>
//         <span>Complete</span>
//         <span>Group Task</span>
//         <span>Review</span>
//         <span>Ongoing With Issue</span>
//         <span>Trashed</span>

//       </div>

//       <div className="top-actions">
//         <button className="btn">Filter</button>
//         <button className="btn">View</button>
//       </div>

//       <TaskTable />

//     </div>

//   )

// }

// export default TodayTasks