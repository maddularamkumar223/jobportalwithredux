import { useSelector } from "react-redux";
import NavProfile from "./NavProfile";
import { NavLink } from "react-router-dom";

const Navigation = () => {
  let navData = [
    {
      name: "home",
      path: "/homePage",
    },
    {
      name: "companies",
      path: "/companies",
    },
    {
      name: "job posts",
      path: "#",
    },
    {
      name: "my network",
      path: "/myNetwork",
    },
  ];
  let singleUser = useSelector((state) => state.user.singleUser);
  console.log(singleUser);
  return (
    <ul>
      <NavProfile data={navData} />
      {singleUser?.role === "hiring" && (
        <NavLink to="/addToJob">Add To Job</NavLink>
      )}
      <li>
        <input type="search" placeholder="Search Your Job" />
      </li>
    </ul>
  );
};

export default Navigation;
