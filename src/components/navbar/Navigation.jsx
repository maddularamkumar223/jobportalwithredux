import { useDispatch, useSelector } from "react-redux";
import NavProfile from "./NavProfile";
import { NavLink } from "react-router-dom";
import { setSearchItem } from "../../slice/JobFilterSlice";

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

  let dispatch = useDispatch();
  let handleSearch = (e) => {
    dispatch(setSearchItem(e.target.value));
  };
  return (
    <ul>
      <NavProfile data={navData} />
      {singleUser?.role === "hiring" && (
        <NavLink to="/addToJob">Add To Job</NavLink>
      )}
      <li>
        <input
          type="search"
          placeholder="Search Your Job"
          onChange={handleSearch}
        />
      </li>
    </ul>
  );
};

export default Navigation;
