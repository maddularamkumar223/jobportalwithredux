import Logo from "./Logo";
import Navigation from "./Navigation";
import Profile from "./Profile";
import Style from "./Navbar.module.css";

const NavContainer = () => {
  return (
    <nav className={Style.navbar}>
      <article>
        <Logo />
      </article>
      <article>
        <Navigation />
      </article>
      <article>
        <Profile />
      </article>
    </nav>
  );
};

export default NavContainer;
