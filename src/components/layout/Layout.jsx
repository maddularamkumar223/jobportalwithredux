import { Outlet } from "react-router-dom";
import NavContainer from "../navbar/NavContainer";

const Layout = () => {
  let sectionCss = {
    height: "90vh",
    display: "flex ",
    alignItems: "center",
    justifyContent: "space-evenly",
    flexDirection: "column",
  };
  return (
    <main>
      <nav>
        <NavContainer />
      </nav>
      <section style={sectionCss}>
        <Outlet />
      </section>
    </main>
  );
};

export default Layout;
