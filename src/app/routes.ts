import { createBrowserRouter } from "react-router";
import { Dashboard } from "./pages/Dashboard";
import { Projects } from "./pages/Projects";
import { SiteMonitoring } from "./pages/SiteMonitoring";
import { Materials } from "./pages/Materials";
import { Workforce } from "./pages/Workforce";
import { Budget } from "./pages/Budget";
import { Reports } from "./pages/Reports";
import { DatabaseSchema } from "./pages/DatabaseSchema";
import { DataFlow } from "./pages/DataFlow";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "projects", Component: Projects },
      { path: "site-monitoring", Component: SiteMonitoring },
      { path: "materials", Component: Materials },
      { path: "workforce", Component: Workforce },
      { path: "budget", Component: Budget },
      { path: "reports", Component: Reports },
      { path: "database-schema", Component: DatabaseSchema },
      { path: "data-flow", Component: DataFlow },
    ],
  },
]);
