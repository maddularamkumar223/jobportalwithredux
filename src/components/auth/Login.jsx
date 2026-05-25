import { useEffect, useState } from "react";
import Form from "./Form";
import Style from "./Form.module.css";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../slice/UserSlice";
import { fetchUsers } from "../../apiCalls/UserApi";
import { useNavigate } from "react-router-dom";

const Login = () => {
  let [loginDetails, setLoginDetails] = useState({
    email: "",
    password: "",
  });
  let { email, password } = loginDetails;
  let loginData = [
    {
      name: "email",
      type: "email",
      state: email,
    },
    {
      name: "password",
      type: "password",
      state: password,
    },
  ];
  let dispatch = useDispatch();
  let navigate = useNavigate();
  let { singleUser, loading } = useSelector((state) => state.user);
  console.log(loading);
  useEffect(() => {
    dispatch(fetchUsers());
  }, []);
  let handleChange = (e) => {
    let { value, name } = e.target;
    setLoginDetails({ ...loginDetails, [name]: value });
  };
  let handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(loginDetails));
  };

  useEffect(() => {
    if (singleUser !== null) {
      alert("Login Done");
      navigate("/homePage");
    }
  }, [singleUser]);
  return (
    <>
      <aside>
        <h1>Login Form</h1>
      </aside>
      <form action="" onSubmit={handleSubmit} className={Style.form}>
        <Form data={loginData} handleChange={handleChange} />
        <aside>
          <button>Submit</button>
        </aside>
      </form>
    </>
  );
};

export default Login;
