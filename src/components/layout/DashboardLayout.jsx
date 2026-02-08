import React from "react";
import { Outlet } from "react-router";
export default function DashboardLayout() {
  return (
    <>
      <h2>this is DashboardLayout</h2>
      <Outlet />
    </>
  );
}
