import NavProfile from "./NavProfile";

const Profile = () => {
  let profileData = [
    {
      name: "notifications",
      path: "#",
    },
    {
      name: "my profile",
      path: "#",
    },
    {
      name: "sign in",
      path: "/",
    },
    {
      name: "log in",
      path: "/login",
    },
  ];
  return (
    <ul>
      <NavProfile data={profileData} />
      <li>
        <button>logout</button>
      </li>
    </ul>
  );
};

export default Profile;
