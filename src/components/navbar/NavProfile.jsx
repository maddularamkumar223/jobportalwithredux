import { NavLink } from "react-router-dom";

const NavProfile = ({ data }) => {
  return (
    <>
      {data.map((value) => {
        return (
          <li key={value.name}>
            <NavLink to={value.path}>{value.name}</NavLink>
          </li>
        );
      })}
    </>
  );
};

export default NavProfile;
