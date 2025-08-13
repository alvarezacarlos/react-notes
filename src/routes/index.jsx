import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";

import Layout from "../components/Layout";

const routesList = [
  {
    path: "/",
    element: (
      <Layout>
        <div>Home</div>
      </Layout>
    ),
  },
  {
    path: "/contact",
    element: (
      <Layout>
        <div>Contact</div>
      </Layout>
    ),
  },
];

const browserRouter = createBrowserRouter(routesList);
const RoutesProvider = () => <RouterProvider router={browserRouter} />;

export default RoutesProvider;
