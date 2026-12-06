import axios from "axios";
import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./MyTask.css";

const loggedInUser = JSON.parse(localStorage.getItem("user")) || {};

const API = "https://ems-api-rgfn.onrender.com/api/tasks";

function MyTask() {
    
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);

  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    assignedTo: "",
    priority: "Medium",
    status: "Pending",
    dueDate:""
  });

const fetchTasks = async () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || !user.id) {
      console.log("User not found");
      return;
    }

    console.log("User ID:", user.id);

    const res = await axios.get(`${API}?assignedTo=${user.id}`);

    setTasks(res.data);
  } catch (error) {
    console.log(error);
  }
};


const fetchUsers = async () => {
  try {
    const res = await axios.get("https://ems-api-rgfn.onrender.com/api/users");
    setUsers(res.data);
  } catch (err) {
    console.log(err);
  }
};

useEffect(() => {
  fetchTasks();
  fetchUsers();
}, []);

const handleAddTask = async () => {
  try {
    await axios.post(API, formData);

    fetchTasks();

    setFormData({
      title: "",
      assignedTo: "",
      priority: "Medium",
      status: "Pending",
      dueDate: "",
    });

  } catch (error) {
    console.log(error.response?.data || error);
  }
};

  

const filteredTasks = tasks.filter(
  (task) =>
    task.assignedTo?.name === loggedInUser.name &&
    task.title.toLowerCase().includes(search.toLowerCase())
);

  const updateTask = async (id) => {
  try {
    await axios.put(`${API}/${id}`, formData);
    fetchTasks();
  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="container-fluid mytask-container">
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card dashboard-card">
            <h5>Total Tasks</h5>
            <h2>{tasks.length}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card dashboard-card completed">
            <h5>Completed</h5>
            <h2>
              {tasks.filter((t) => t.status === "Completed").length}
            </h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card dashboard-card progress-card">
            <h5>In Progress</h5>
            <h2>
              {tasks.filter((t) => t.status === "In Progress").length}
            </h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card dashboard-card pending">
            <h5>Pending</h5>
            <h2>
              {tasks.filter((t) => t.status === "Pending").length}
            </h2>
          </div>
        </div>
      </div>

      <div className="card shadow-sm p-3">
        <div className="d-flex justify-content-between mb-3 flex-wrap">
          <h3>My Tasks</h3>
        </div>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Search Task..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Title</th>
                <th>Assigned To</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Due Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredTasks.map((task) => (
                <tr key={task._id}>
                  <td>{task.title}</td>

                  <td>{task.assignedTo?.name}</td>

                  <td>
                    <span
                      className={`badge ${
                        task.priority === "High"
                          ? "bg-danger"
                          : task.priority === "Medium"
                          ? "bg-warning text-dark"
                          : "bg-success"
                      }`}
                    >
                      {task.priority}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`badge ${
                        task.status === "Completed"
                          ? "bg-success"
                          : task.status === "In Progress"
                          ? "bg-primary"
                          : "bg-secondary"
                      }`}
                    >
                      {task.status}
                    </span>
                  </td>

                  <td>
  {task.dueDate
    ? new Date(task.dueDate).toLocaleDateString()
    : "-"}
</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div
        className="modal fade"
        id="taskModal"
        tabIndex="-1"
      >
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5>Add Task</h5>
              <button
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">

              <input
                className="form-control mb-2"
                placeholder="Task Title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    title: e.target.value,
                  })
                }
              />

              <select
  className="form-select mb-2"
  value={formData.assignedTo}
  onChange={(e) =>
    setFormData({
      ...formData,
      assignedTo: e.target.value,
    })
  }
>
   <option value="">Select User</option>

  {users.map((user) => (
    <option key={user._id} value={user._id}>
  {user.name}
</option>
  ))}
</select>

              <select
                className="form-select mb-2"
                value={formData.priority}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    priority: e.target.value,
                  })
                }
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>

              <select
                className="form-select mb-2"
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value,
                  })
                }
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>

              

              <input
                type="date"
                className="form-control"
                value={formData.dueDate}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    dueDate: e.target.value,
                  })
                }
              />
            </div>

                        <div className="modal-footer">
              <button
  className="btn btn-success"
  data-bs-dismiss="modal"
  onClick={handleAddTask}
>
  Save Task
</button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default MyTask;