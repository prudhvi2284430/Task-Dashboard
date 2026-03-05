import React, { useState, useRef, useEffect } from "react"
import { createPortal } from "react-dom"
import tasks from "./data/tasks"

import { FiEye, FiUserPlus, FiTrash2 } from "react-icons/fi"
import { HiDotsHorizontal } from "react-icons/hi";
import { LuPencilLine } from "react-icons/lu";
import "../styles/dashboard.css"

function TaskTable() {
    const [menuIndex, setMenuIndex] = useState(null)
    const toggleMenu = (index) => {
        setMenuIndex(menuIndex === index ? null : index)
    }

    return (
        <div className="table-container">
            <table className="task-table">
                <thead>
                    <tr>
                        <th className="activity-col">Activity</th>
                        <th>Category</th>
                        <th>Task Number</th>
                        <th>Status</th>
                        <th>Task Name</th>
                        <th>Stores</th>
                        <th>Created On</th>
                        <th>Due Date</th>
                        <th>Assigned Vendor</th>
                        <th>Items</th>
                        <th className="actions">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {tasks.map((task, index) => (
                        <tr key={index}>
                            <td>{task.activity}</td>
                            <td>{task.category}</td>
                            <td>{task.taskNumber}</td>
                            <td>
                                <span className={`status ${task.status.toLowerCase()}`}>
                                    {task.status}
                                </span>
                            </td>
                            <td>{task.taskName}</td>
                            <td>{task.stores}</td>
                            <td>{task.createdOn}</td>
                            <td>{task.dueDate}</td>
                            <td>
                                <div className="vendor">
                                    <div className="avatar">{task.vendor.charAt(0)}</div>
                                    {task.vendor}
                                </div>
                            </td>
                            <td>{task.items}</td>
                            <td className="actions">
                                <div className="action-icons">
                                    <button className="icon-btn">
                                        <FiEye />
                                    </button>
                                    <button className="icon-btn">
                                        <FiUserPlus />
                                    </button>
                                    <div className="divider"></div>

                                    <div className="menu">
                                        <button className="icon-btn" onClick={(e) => toggleMenu(index)}
                                        >
                                            <HiDotsHorizontal />
                                        </button>

                                        {menuIndex === index &&
                                            <div
                                                className="dropdown"
                                            >
                                                <div className="dropdown-item">
                                                    <FiEye /> View
                                                </div>
                                                <div className="dropdown-item">
                                                    <LuPencilLine /> Edit
                                                </div>
                                                <div className="dropdown-item delete">
                                                    <FiTrash2 /> Delete
                                                </div>
                                            </div>
                                        }
                                    </div>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default TaskTable