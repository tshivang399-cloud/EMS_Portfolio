import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <aside className="sidebar">
      <ul>
        <li>
          <NavLink to="/">Dashboard</NavLink>
        </li>

        {user?.role === "Admin" && (
          <>
            <li>
              <NavLink to="/roles">
                Roles
              </NavLink>
            </li>

            <li>
              <NavLink to="/assignRoles">
                Assign Roles
              </NavLink>
            </li>
            <li>
              <NavLink to="/all-users">
                All Users
              </NavLink>
            </li>
             <li>
              <NavLink to="/task">
                Task
              </NavLink>
            </li>
             
             <li>
              <NavLink to="/courses">
                Course
              </NavLink>
            </li>
             <li>
              <NavLink to="/certification">
                Certification
              </NavLink>
            </li>
             <li>
              <NavLink to="/examSchedule">
                ExamSchedule
              </NavLink>
            </li>
            <li>
              <NavLink to="/intern">
                Intern
              </NavLink>
            </li>
            <li>
              <NavLink to="/developer">
                Developer
              </NavLink>
            </li>
             <li>
              <NavLink to="/project">
                Project
              </NavLink>
            </li>

            <li>
              <NavLink to="/myTask">
                MyTask
              </NavLink>
            </li>
             
            
             
          </>
        )}
         {user?.role === "Intern" && (
          <>
             <li>
              <NavLink to="/certification">
                Certification
              </NavLink>
            </li>
             <li>
              <NavLink to="/examSchedule">
                ExamSchedule
              </NavLink>
            </li>
               <li>
              <NavLink to="/myTask">
                MyTask
              </NavLink>
            </li>
            <li>
              <NavLink to="/courses">
                Course
              </NavLink>
            </li>
          
          
             
          </>
        )}
        {user?.role === "H.R" && (
          <>
      
            <li>
              <NavLink to="/intern">
                Intern
              </NavLink>
            </li>
            <li>
              <NavLink to="/developer">
                Developer
              </NavLink>
            </li>
             <li>
              <NavLink to="/myTask">
                MyTask
              </NavLink>
            </li>
          
             
          </>
        )}
        {user?.role === "Developer" && (
          <>
            

             <li>
              <NavLink to="/project">
                Project
              </NavLink>
            </li>
             <li>
              <NavLink to="/myTask">
                MyTask
              </NavLink>
            </li>
          
          
          
             
          </>
        )}
        
      </ul>
    </aside>
  );
}

export default Sidebar;