import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SectionTransitionProvider } from "@/context/SectionTransition";
import { SectionRoute } from "@/components/SectionRoute";
import Index from "./pages/Index";
import ProjectsPage from "./pages/ProjectsPage";
import WorkPage from "./pages/WorkPage";
import SideQuestsPage from "./pages/SideQuestsPage";
import ContactPage from "./pages/ContactPage";
import ProjectDetail from "./pages/ProjectDetail";
import ArchitectureDetail from "./pages/ArchitectureDetail";
import FRDDetail from "./pages/FRDDetail";
import Resume from "./pages/Resume";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <SectionTransitionProvider>
          <Routes>
            <Route element={<SectionRoute />}>
              <Route path="/" element={<Index />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/side-quests" element={<SideQuestsPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Route>
            <Route path="/project/:projectId" element={<ProjectDetail />} />
            <Route path="/project/:projectId/architecture" element={<ArchitectureDetail />} />
            <Route path="/project/:projectId/frd" element={<FRDDetail />} />
            <Route path="/resume" element={<Resume />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </SectionTransitionProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
