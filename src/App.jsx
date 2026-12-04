import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout/Layout";

import Dashboard from "./pages/Dashboard";
import Student from "./pages/Student";
import Country from "./pages/Country";
import Roles from "./pages/Roles";
import AssignRoles from "./pages/AssignRoles";
import AllUsers from "./pages/AllUsers";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Task from "./pages/Task";
import Course from "./pages/Course";
import Certification from "./pages/Certification";
import ExamSchedule from "./pages/ExamSchedule";
import Intern from "./pages/Intern";
import Developer from "./pages/Developer";

import ProtectedRoute from "./pages/ProtectedRoute";
import RoleRoute from "./pages/RoleRoute";
import Project from "./pages/Project";
import MyTask from "./pages/MyTask";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />

        <Route path="student" element={<Student />} />

        <Route
          path="country"
          element={
            <RoleRoute allowedRoles={["Admin", "Manager", "Intern"]}>
              <Country />
            </RoleRoute>
          }
        />

        <Route
          path="roles"
          element={
            <RoleRoute allowedRoles={["Admin"]}>
              <Roles />
            </RoleRoute>
          }
        />

        <Route
          path="assignRoles"
          element={
            <RoleRoute allowedRoles={["Admin"]}>
              <AssignRoles />
            </RoleRoute>
          }
        />

        <Route
          path="all-users"
          element={
            <RoleRoute allowedRoles={["Admin"]}>
              <AllUsers />
            </RoleRoute>
          }
        />

        <Route
          path="task"
          element={
            <RoleRoute allowedRoles={["Admin"]}>
              <Task />
            </RoleRoute>
          }
        />

        

        <Route
          path="courses"
          element={
            <RoleRoute allowedRoles={["Admin","Intern"]}>
              <Course />
            </RoleRoute>
          }
        />

        <Route
          path="certification"
          element={
            <RoleRoute allowedRoles={["Admin", "Intern"]}>
              <Certification />
            </RoleRoute>
          }
        />

        <Route
          path="examSchedule"
          element={
            <RoleRoute allowedRoles={["Admin", "Intern"]}>
              <ExamSchedule />
            </RoleRoute>
          }
        />

        <Route
          path="intern"
          element={
            <RoleRoute allowedRoles={["Admin", "H.R"]}>
              <Intern />
            </RoleRoute>
          }
        />

        <Route
          path="developer"
          element={
            <RoleRoute allowedRoles={["Admin", "H.R"]}>
              <Developer />
            </RoleRoute>
          }
        />
         <Route
          path="project"
          element={
            <RoleRoute allowedRoles={["Admin", "Developer"]}>
              <Project />
            </RoleRoute>
          }
        />
        <Route
          path="myTask"
          element={
            <RoleRoute allowedRoles={["Admin", "Developer","Intern","H.R"]}>
              <MyTask />
            </RoleRoute>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;