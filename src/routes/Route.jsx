import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Register from "../components/auth/Register";
import Login from "./../components/auth/Login";
import AddToJob from "../components/jobPost/AddToJob";
import HomePage from "../components/homePage/HomePage";
import MyProfile from "../components/myProfile/MyProfile";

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
    ],
  },
]);
export default Route;
