import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../../apiCalls/UserApi";
import Style from "./Mynetwork.module.css"

const Mynetwork = () => {
  let usersData = useSelector((state) => state.user.users);
  let dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);
  return (
    <>
      <article>NO FRIENDS</article>
      <section className={Style.suggestions}>
        {usersData.map((user) => {
          return (
            <article>
              <p>Name: {user.name}</p>
              <p>Role: {user.role}</p>
              <button>Add To Network</button>
            </article>
          );
        })}
      </section>
    </>
  );
};

export default Mynetwork;
