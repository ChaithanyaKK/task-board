import { useState, useEffect } from "react";
import { collection, addDoc, getDocs, updateDoc, doc } from "firebase/firestore";
import { db, auth } from "../firebase";
import Logout from "../components/Logout";

function Board() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Fetch tasks
  const fetchTasks = async () => {
    const snapshot = await getDocs(collection(db, "tasks"));
    const taskList = snapshot.docs.map(d => ({
      id: d.id,
      ...d.data()
    }));
    setTasks(taskList);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const addTask = async () => {
    if (task === "") return;

    await addDoc(collection(db, "tasks"), {
      title: task,
      status: "todo",
      user: auth.currentUser?.email || "Unknown",
      dueDate: "2026-01-10"
    });

    setTask("");
    fetchTasks();
  };

  // Change status
  const changeStatus = async (id, newStatus) => {
    await updateDoc(doc(db, "tasks", id), {
      status: newStatus
    });
    fetchTasks();
  };

  return (
    <div>

      {/* HEADER */}
      <div className="board-header">
        <h1>Project Task Board</h1>
        <Logout />
      </div>

      {/* TASK INPUT */}
      <div className="task-input">
        <input
          placeholder="New task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      {/* TABLE */}
      <table border="1" cellPadding="10" cellSpacing="0" width="100%">
        <thead>
          <tr>
            <th>Task Title</th>
            <th>Status</th>
            <th>User</th>
            <th>Due Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map(t => (
            <tr key={t.id}>
              <td>{t.title}</td>
              <td>{t.status}</td>
              <td>{t.user || "Unknown"}</td>
              <td>{t.dueDate || "N/A"}</td>
              <td>
                {t.status === "todo" && (
                  <button onClick={() => changeStatus(t.id, "inprogress")}>
                    Move to In Progress
                  </button>
                )}

                {t.status === "inprogress" && (
                  <button onClick={() => changeStatus(t.id, "done")}>
                    Move to Done
                  </button>
                )}

                {t.status === "done" && (
                  <span>Completed</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Board;
