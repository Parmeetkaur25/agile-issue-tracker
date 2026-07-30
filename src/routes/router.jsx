import { createBrowserRouter } from "react-router";

import RootLayout from "../layouts/RootLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import Dashboard from "../pages/Dashboard";
import ProjectDetails from "../pages/ProjectDetails";
import NewTask from "../pages/NewTask";
import NotFound from "../pages/NotFound";

import { createTaskAction } from "../actions/taskActions";


const router = createBrowserRouter([
  {
    path: "/",

    element: <RootLayout />,

    children: [
      {
        element: <DashboardLayout />,

        children: [

          {
            index: true,
            element: <Dashboard />,
          },


          {
            path: "project/:projectId",
            element: <ProjectDetails />,
          },


          {
            path: "project/:projectId/new-task",
            element: <NewTask />,
            action: createTaskAction,
          },

        ],
      },
    ],
  },


  {
    path: "*",
    element: <NotFound />,
  },
]);


export default router;