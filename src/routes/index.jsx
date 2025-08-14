import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";

import Layout from "../components/Layout";

// pages
import EventList from "../pages/Events";
import EventDetail from '../pages/Events/components/EventDetail'
import Profile from '../pages/Profile'
import LikedEvents from "../pages/Profile/components/LikedEvents";
import MyInfo from "../pages/Profile/components/MyInfo";

const routesList = [
  {
    path: "/",
    element: (
      <Layout>
        <EventList />
      </Layout>
    ),
  },
  {
    path: "/events/:eventId",
    element: (
      <Layout>
        <EventDetail />
      </Layout>
    ),
  },
  {
    path: "/profile",
    element: (
      <Layout>
        <Profile />
      </Layout>
    ),
    children: [
      {
        path: "",
        element: <LikedEvents />,
      },
      {
        path: "path-info",
        element: <MyInfo />,
      },
    ],
  },
  {
    path: "*", // Esto captura todas las rutas no definidas
    element: <Navigate to="/" />,
  },
];

const browserRouter = createBrowserRouter(routesList);
const RoutesProvider = () => <RouterProvider router={browserRouter} />;

export default RoutesProvider;