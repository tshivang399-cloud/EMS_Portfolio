import React, { useState,useEffect  } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Task.css";

const Task = () => {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
const [loading, setLoading] = useState(true);
  const [editId,setEditId]=useState(null);
  const[formData,setFormData]=useState({
    title:"",
    assignedTo:"",
    priority:"Medium",
    status:"Pending",
    dueDate:"",
  });


  useEffect(() => {
  fetchTasks();
  fetchUsers();
}, []);

const fetchTasks=async()=>{

const res=await axios.get("https://ems-api-rgfn.onrender.com/api/tasks");

setTasks(res.data);

};

const fetchUsers = async () => {
    try {
      const response = await axios.get(
        "https://ems-api-rgfn.onrender.com/api/users"
      );

      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async(e)=>{

e.preventDefault();

if(editId){

await axios.put(`https://ems-api-rgfn.onrender.com/api/tasks/${editId}`, formData);

setEditId(null);

}else{

await axios.post("https://ems-api-rgfn.onrender.com/api/tasks", formData);

}

fetchTasks();
fetchUsers();

setFormData({
title:"",
assignedTo:"",
priority:"Medium",
status:"Pending",
dueDate:"",
});

}

  const deleteTask = async(id)=>{

await axios.delete(`https://ems-api-rgfn.onrender.com/api/tasks/${id}`);

fetchTasks();

}

  return (
    <div className="task-container">
      <div className="container-fluid">

        <div className="task-header">
          <h2>Task Management</h2>
          <p>Create, Assign and Manage Tasks</p>
        </div>

        <div className="card task-form-card shadow">
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row g-3">

                <div className="col-md-4">
                  <label className="form-label">Task Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label">Assigned To</label>
                  <select
      className="form-select"
       name="assignedTo"
       value={formData.assignedTo}
       onChange={handleChange}
      required
       >
  <option value="">Select User</option>

  {users.map((user) => (
    <option key={user._id} value={user._id}>
      {user.name}
    </option>
  ))}
</select>
                  
                </div>

                <div className="col-md-2">
                  <label className="form-label">Priority</label>
                  <select
                    className="form-select"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>

                <div className="col-md-2">
                  <label className="form-label">Status</label>
                  <select
                    className="form-select"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </div>

                <div className="col-md-4">
                  <label className="form-label">Due Date</label>
                  <input
                    type="date"
                    className="form-control"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4 d-flex align-items-end">
                  <button className="btn btn-task w-100">
                    Add Task
                  </button>
                </div>

              </div>
            </form>
          </div>
        </div>

        <div className="card shadow mt-4">
          <div className="card-header table-header">
            <h5 className="mb-0">Task List</h5>
          </div>

          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover align-middle">

                <thead>
                  <tr>
                    <th>#</th>
                    <th>Task</th>
                    <th>Assigned To</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Due Date</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {tasks.map((task, index) => (
                    <tr key={task._id}>
                      <td>{index + 1}</td>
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

                      <td>{task.dueDate}</td>

                      <td>
                        <button
className="btn btn-warning btn-sm me-2"
onClick={()=>{

setEditId(task._id);

setFormData({
title:task.title,
assignedTo:task.assignedTo,
priority:task.priority,
status:task.status,
dueDate:task.dueDate
});

}}
>
Edit
</button>

                      <button
className="btn btn-danger btn-sm"
onClick={()=>deleteTask(task._id)}
>
Delete
</button>
                      </td>
                    </tr>
                  ))}

                  {tasks.length === 0 && (
                    <tr>
                      <td colSpan="7" className="text-center">
                        No Tasks Found
                      </td>
                    </tr>
                  )}
                </tbody>

              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Task;