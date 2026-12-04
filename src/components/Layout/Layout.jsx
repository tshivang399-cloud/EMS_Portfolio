import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import Footer from "../Footer/Footer";

import { Outlet } from "react-router-dom";

import "./Layout.css";

function Layout() {
  return (
    <div className="layout">

      <Header />

      <div className="main-section">

        <Sidebar />

        <div className="content">
          <Outlet />
        </div>

      </div>

      <Footer />

    </div>
  );
}

export default Layout;