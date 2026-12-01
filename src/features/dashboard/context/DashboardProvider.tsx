import { useState, type ReactNode } from "react";
import type { SelectedCity } from "../types/locationType";
import DashboardContext from "./DashboardContext";

type DashboardProviderProps = {
  children: ReactNode;
};
export default function DashboardProvider({
  children,
}: DashboardProviderProps) {
  const [selectedCity, setSelectedCity] = useState<SelectedCity | null>(null);

  return (
    <DashboardContext.Provider
      value={{
        selectedCity,
        setSelectedCity,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}
