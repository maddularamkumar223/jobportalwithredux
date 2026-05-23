import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Register from "../components/auth/Register";
import Login from "./../components/auth/Login";
import AddToJob from "../components/jobPost/AddToJob";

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
    ],
  },
]);
export default Route;
