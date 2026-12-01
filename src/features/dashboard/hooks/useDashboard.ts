import { useContext } from "react";
import DashboardContext from "../context/DashboardContext";

export default function useDashboard() {
  const context = useContext(DashboardContext);

  if (!context) {
    throw new Error("useDashboard is not in Authprovider");
  }

  return context
}
