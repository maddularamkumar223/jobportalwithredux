import NavProfile from "./NavProfile";

const Navigation = () => {
  let navData = [
    {
      name: "home",
      path: "#",
    },
    {
      name: "companies",
      path: "#",
    },
    {
      name: "job posts",
      path: "#",
    },
    {
      name: "my network",
      path: "#",
    },
    {
      name: "add the job",
      path: "/addToJob",
    },
  ];
  return (
    <ul>
      <NavProfile data={navData} />
      <li>
        <input type="search" placeholder="Search Your Job" />
      </li>
    </ul>
  );
};

export default Navigation;
