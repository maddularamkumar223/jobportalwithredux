import { useDispatch, useSelector } from "react-redux";
import NavProfile from "./NavProfile";
import { logout } from "../../slice/UserSlice";

const Profile = () => {
  let profileData = [
    {
      name: "notifications",
      path: "/notifications",
    },
    {
      name: "my profile",
      path: "/myProfile",
    },
  ];

  let loginSignUp = [
    {
      name: "sign in",
      path: "/",
    },
    {
      name: "log in",
      path: "/login",
    },
  ];

  let singleUser = useSelector((state) => state.user.singleUser);
  let dispatch = useDispatch();
  return (
    <ul>
      <NavProfile data={profileData} />
      {singleUser !== null && (
        <li>
          <button onClick={() => dispatch(logout())}>logout</button>
        </li>
      )}
      {singleUser === null && <NavProfile data={loginSignUp} />}
    </ul>
  );
};

export default Profile;
