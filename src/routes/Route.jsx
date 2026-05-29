import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Register from "../components/auth/Register";
import Login from "./../components/auth/Login";
import AddToJob from "../components/jobPost/AddToJob";
import HomePage from "../components/homePage/HomePage";
import MyProfile from "../components/myProfile/MyProfile";
import ViewSingleJob from "../components/jobPost/ViewSingleJob";
import Companies from "../components/companies/Companies";
import Mynetwork from "../components/myNetwork/Mynetwork";
import EditProfile from "../components/myProfile/EditProfile";
import NotificationsData from "../components/notifications/NotificationsData";

let Route = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Register />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/addToJob",
        element: <AddToJob />,
      },
      {
        path: "/homePage",
        element: <HomePage />,
      },
      {
        path: "/myProfile",
        element: <MyProfile />,
      },
      {
        path: "/singleJob/:id",
        element: <ViewSingleJob />,
      },
      {
        path: "/companies",
        element: <Companies />,
      },
      {
        path: "/myNetwork",
        element: <Mynetwork />,
      },
      {
        path: "/editForm/:id",
        element: <EditProfile />,
      },
      {
        path: "/notifications",
        element: <NotificationsData />,
      },
    ],
  },
]);
export default Route;
