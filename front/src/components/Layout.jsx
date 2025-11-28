import NavBar from "./NavBar";
import { Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <>
      <NavBar />
      <div className="container mt-4">
        <Outlet />
      </div>
    </>
  );
}