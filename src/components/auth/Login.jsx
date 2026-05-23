import { useState } from "react";
import Form from "./Form";
import Style from "./Form.module.css";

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
  let handleChange = (e) => {
    let { value, name } = e.target;
    setLoginDetails({ ...loginDetails, [name]: value });
  };
  let handleSubmit = (e) => {
    e.preventDefault();
    console.log(loginDetails);
  };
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
