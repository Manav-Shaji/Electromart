import { Outlet } from "react-router-dom";
import ElectromartNavbar from "../Admin/components/ElectromartNavbar.jsx";
import ElectromartSideNavbar from "../Admin/components/ElectromartSideNavbar.jsx";

function ElectromartAdminLayout(props) {
  return (
    <div className="d-flex">
      <ElectromartSideNavbar />
      <div className="flex-grow-1" style={{ minWidth: 0 }}>
        <ElectromartNavbar {...props} />
        <Outlet />
      </div>
    </div>
  );
}

export default ElectromartAdminLayout;
