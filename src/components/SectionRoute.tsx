import { Outlet, useLocation } from "react-router-dom";
import { SectionLayout } from "@/components/SectionLayout";

export const SectionRoute = () => {
  const location = useLocation();

  return (
    <SectionLayout fitViewport={location.pathname === "/" || location.pathname === "/contact"}>
      <Outlet />
    </SectionLayout>
  );
};
