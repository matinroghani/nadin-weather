import { createContext } from "react";
import type { SelectedCity } from "../types/locationType";

export interface DashboardContextValue {
  selectedCity: SelectedCity | null;
  setSelectedCity: (city: SelectedCity | null) => void;
}

const DashboardContext = createContext<DashboardContextValue | undefined>(
  undefined,
);

export default DashboardContext