import React, {useState,useEffect} from "react";
import {Modal,Button} from "react-bootstrap";
import axios from "axios";
import "./AssignRoles.css";

function AssignRoles() {
    const [show,setShow]=useState(false);
    const [formData,setFormData]=useState({
        user:"",
        role:"",
    });

    const [assignments,setAssignments]=useState([]);
    const [isEdit,setIsEdit]=useState(false);
    const [selectedRole,setSelectedRole]=useState(null);
    const [users,setUsers]=useState([]);
    const [roles,setRoles]=useState([]);

    const fetchUsers=async ()=>{
        try{
            const response=await axios.get(
                "https://ems-api-rgfn.onrender.com/api/users"
            );
            setUsers(response.data);

        }catch(error){
            console.log(error);
        }
    };

    const fetchRoles=async ()=>{
        try{
            const response=await axios.get(
                 "https://ems-api-rgfn.onrender.com/api/roles"
            );
            setRoles(response.data);
        }catch(error){
            console.log(error);
        }
    };

    const fetchAssignments=async ()=>{
        try{
        const response=await axios.get(
            "https://ems-api-rgfn.onrender.com/api/assignRoles"
        );
        setAssignments(response.data);
    }catch(error){
        console.log(error);
    }
};

useEffect(()=>{
    fetchAssignments();
    fetchRoles();
    fetchUsers();
},[]);

const handleClose=()=>{
    setShow(false);
    setIsEdit(false);
    setSelectedRole(null);
    setFormData({
         user:"",
         role:"",
    });
};

const handleShow=()=>setShow(true);

const handleChange=(e)=>{
    setFormData({
        ...formData,
        [e.target.name] : e.target.value,
    });
};

const handleView=(item)=>{
    alert(`User: ${item.user?.name}\nRole: ${item.role?.name}`);
};

const handleEdit=(item)=>{
    setSelectedRole(item);
    setFormData({
        user:item.user,
        role:item.role,
    });
    setIsEdit(true);
    setShow(true);
};

const handleSubmit=async (e)=>{
    e.preventDefault();

    if(!formData.user || !formData.role){
        alert("Please select User and Role");
        return;
    }
    try{
        if(isEdit){
            await axios.put(
                `https://ems-api-rgfn.onrender.com/api/assignRoles/${selectedRole._id}`,
                formData
            );
            alert("Role updated successfully");
        }else{
            await axios.post(
                "https://ems-api-rgfn.onrender.com/api/assignRoles",
                formData
            );
            alert("Role Assigned Successfully");
        }
        fetchAssignments();
        handleClose();
    }catch(error){
        console.log(errror);
        alert("Error assigning role");
    }
};

const handleDelete=async (id)=>{
    if(!window.confirm("Are you sure you want to delete this assignment?")){
        return;
    }

    try{
        await axios.delete(
             `http://localhost:5000/api/assignRoles/${id}`
        );
        alert("Role deleted successfully");
        fetchAssignments();
    }catch(error){
        console.log(error);
        alert("Error deleting role");
    }
};
  return (
    <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
            <h3>Assign Roles</h3>
            <Button variant="primary" onClick={handleShow}>
                Assign Role
            </Button>
        </div>
        <table className="table table-bordered table-striped">
            <thead className="table-dark">
                <tr>
                    <th>Serial Number</th>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {assignments.length > 0 ?(
                       assignments.map((item,index)=>(
                        <tr key={item._id}>
                            <td>{index+1}</td>
                            <td>{item.user?.name || "User Deleted"}</td>
                            <td>{item.role?.name || "Role Deleted"}</td>
                            <td>
                                <Button
                                variant="info"
                                size="sm"
                                className="me-2"
                                onClick={()=>handleView(item)}
                                >
                                    View
                                </Button>
                                <Button
                                variant="warning"
                                size="sm"
                                className="me-2"
                                onClick={()=>handleEdit(item)}
                                >
                                    Edit
                                </Button>
                                <Button
                                variant="danger"
                                size="sm"
                                onClick={()=>handleDelete(item._id)}
                                >
                                    Delete
                                </Button>
                            </td>
                        </tr>
                       ))
                ):(
                    <tr>
                        <td colSpan="3" className="text-center">
                            No Roles Assigned
                        </td>
                    </tr>
                )

                }
            </tbody>
        </table>
        <Modal show={show} onHide={handleClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>Assign Role</Modal.Title>

            </Modal.Header>
            <Modal.Body>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Select User</label>
                        <select
                        className="form-select"
                        name="user"
                        value={formData.user}
                        onChange={handleChange}
                        >
                            <option value="">Choose User</option>

                            {users.map((user)=>(
                              <option key={user._id} value={user._id}>
                                {user.name}
                              </option>
                            ))

                            }
                        </select>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Select Role</label>
                        <select
                        className="form-select"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        >
                            <option value="">Choose Role</option>
                            {roles.map((role)=>(
                                <option key={role._id} value={role._id}>
                                    {role.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <Button type="submit" variant="primary" className="w-100">
                        Assign Role
                    </Button>

                </form>
            </Modal.Body>
        </Modal>

    </div>
  )
}

export default AssignRoles