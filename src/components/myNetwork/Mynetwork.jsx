import { use, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editUser, fetchUsers } from "../../apiCalls/UserApi";
import Style from "./Mynetwork.module.css";

const Mynetwork = () => {
  let { users, singleUser } = useSelector((state) => state.user);
  let dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  let updateConnections = (connectionId) => {
    let connectionsData = {
      connections: [...singleUser.connections, connectionId],
    };
    dispatch(editUser({ id: singleUser.id, data: connectionsData }));
  };
  let updateConnectionsRemove = (connectionId) => {
    let filterData = singleUser.connections.filter(
      (value) => value !== connectionId,
    );
    let connectionsData = {
      connections: filterData,
    };
    dispatch(editUser({ id: singleUser.id, data: connectionsData }));
  };
  return (
    <>
      <article className={Style.suggestions}>
        {users
          .filter((value) => singleUser?.connections.includes(value?.id))
          .map((user) => {
            return (
              <article>
                <p>Name: {user.name}</p>
                <p>Role: {user.role}</p>
                <button onClick={() => updateConnectionsRemove(user?.id)}>
                  Remove From Network
                </button>
              </article>
            );
          })}
      </article>
      <section className={Style.suggestions}>
        {users
          .filter((user) => user?.id !== singleUser?.id)
          .map((user) => {
            return (
              <article>
                <p>Name: {user.name}</p>
                <p>Role: {user.role}</p>
                <button onClick={() => updateConnections(user?.id)}>
                  Add To Network
                </button>
              </article>
            );
          })}
      </section>
    </>
  );
};

export default Mynetwork;
