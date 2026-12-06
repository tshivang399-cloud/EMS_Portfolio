import React, {useState,useEffect} from "react";
import {Modal,Button,Form,Table} from "react-bootstrap";
import axios from "axios";

function Roles() {

  const [show,setShow]=useState(false);
  const [roleName,setRoleName]=useState("");
  const [roles,setRoles]=useState([]);
  const [selectedRole,setSelectedRole]=useState(null);
  const [isEdit,setIsEdit]=useState(false);
  const [editId,setEditId]=useState(null);

  const fetchRoles=async ()=>{
       try{
        const response=await axios.get("https://ems-api-rgfn.onrender.com/api/roles");
        setRoles(response.data);
       }catch(error){
        console.log(error)
       }
  };

  useEffect(()=>{
    fetchRoles();
  },[]);

  const handleClose=()=>{
    setShow(false);
    setRoleName("");
  };

  const handleShow=()=>{
    setShow(true);
  };

  const handleSubmit=async (e)=>{
    e.preventDefault();
    try{
      if(isEdit){
        await axios.put(
          `https://ems-api-rgfn.onrender.com/api/roles/${editId}`,
          {name: roleName}
        )
        alert("Role updated successfully");
      }else{
        await axios.post(
           "https://ems-api-rgfn.onrender.com/api/roles",
           {name:roleName}
        )
        alert("Role updated successfully");
      }

      fetchRoles();
      setRoleName("");
      setEditId(null);
      setIsEdit(false);
      handleClose();
    }catch(error){
      console.log(error);
    }
  };

  const handleView=(role)=>{
    setSelectedRole(role);
  };

  const handleEdit=(role)=>{
    setRoleName(role.name);
    setEditId(role._id);
    setIsEdit(true);
    setShow(true);
  };

  const handleDelete=async (id)=>{
    try{
      await axios.delete(
         `https://ems-api-rgfn.onrender.com/api/roles/${id}`
      );
      fetchRoles();

      if(selectedRole?._id===id){
        setSelectedRole(null);
      }

      alert("Role Deleted Successfully");
    }catch(error){
      console.log(error);
    }
  }
  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Role Management</h3>
        <Button variant="primary" onClick={handleShow}>
          Add Role
        </Button>
      </div>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Serial Number</th>
            <th>Role Name</th>
            <th width="150">Action</th>
          </tr>
        </thead>

        <tbody>
          { roles.length> 0 ?(
            roles.map((role,index)=>(
              <tr key={role._id}>
                <td>{index+1}</td>
                <td>{role.name}</td>

                <td>
                  <div className="d-flex align-items-center gap2">
                    <Button
                    variant="info"
                    size="sm"
                    onClick={()=>handleView(role)}
                    >
                      View
                    </Button>

                    <Button
                    variant="warning"
                    size="sm"
                    onClick={()=>handleEdit(role)}
                    >
                      Edit
                    </Button>

                    <Button
                    variant="danger"
                    size="sm"
                    onClick={()=>handleDelete(role._id)}
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))

          ):(
            <tr>
              <td colSpan="3" className="text-center">
                No Roles Found
              </td>
            </tr>
          )

          }
        </tbody>
      </Table>

      {selectedRole &&(
        <div className="card mt-4 shadow">
          <div className="card-header bg-info text-white">
            <h5 className="mb-0">Role Details</h5>
          </div>
          <div className="card-body">
            <p>
              <strong>Role Name:</strong> {selectedRole.name}
            </p>
          </div>
          </div>
      )

      }

      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {isEdit? "Edit Role" : "Add Role"}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group>
              <Form.Label>Role Name</Form.Label>
              <Form.Control
              type="text"
              placeholder="Enter Role Name"
              value={roleName}
              onChange={(e)=>setRoleName(e.target.value)}
              required
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>

            <Button variant="primary" type="submit">
              {isEdit? "Update Role" : "Save Role"}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

    </div>
  )
}

export default Roles