import { useEffect, useState } from "react";
import Form from "./Form";
import Style from "./Form.module.css";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "./../../apiCalls/UserApi";
import { useNavigate } from "react-router-dom";

const Register = () => {
  let [userDetails, setUserDetails] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    mobileNo: "",
    gender: "",
    role: "",
    dob: "",
  });
  let { name, email, password, confirmPassword, mobileNo, gender, role, dob } =
    userDetails;
  let mergerColumn = {
    gridColumn: "1/3",
    textAlign: "center",
  };
  let registerData = [
    {
      name: "name",
      type: "text",
      state: name,
    },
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
    {
      name: "confirmPassword",
      type: "password",
      state: confirmPassword,
    },
    {
      name: "mobileNo",
      type: "tel",
      state: mobileNo,
    },
    {
      name: "dob",
      type: "date",
      state: dob,
    },
  ];

  let dispatch = useDispatch();
  let handleChange = (e) => {
    let { value, name } = e.target;
    setUserDetails({ ...userDetails, [name]: value });
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    if (
      name === "" ||
      email === "" ||
      password === "" ||
      confirmPassword === "" ||
      mobileNo === "" ||
      gender === "" ||
      role === "" ||
      dob === ""
    ) {
      alert("Fill All The Fields");
    } else if (password !== confirmPassword) {
      alert("Password Mismatch");
    } else {
      let details = {
        name: name,
        email: email,
        password: password,
        mobileNo: mobileNo,
        gender: gender,
        role: role,
        dob: dob,
        connections: [],
      };
      dispatch(addUser(details));
    }
  };

  let response = useSelector((state) => state.user.addResponse);
  let navigate = useNavigate();
  useEffect(() => {
    if (response === 201) {
      alert("Registration Done");
      navigate("/login");
    }
  }, [response]);
  return (
    <>
      <aside>
        <h1>Registration Form</h1>
      </aside>
      <form onSubmit={handleSubmit} className={Style.form}>
        <Form data={registerData} handleChange={handleChange} />
        <aside onChange={handleChange} value={gender}>
          <label htmlFor="">Gender</label>
          <input type="radio" name="gender" value="male" />
          Male
          <input type="radio" name="gender" value="female" />
          Female
          <input type="radio" name="gender" value="other" />
          Other
        </aside>
        <aside onChange={handleChange} value={role}>
          <label htmlFor="">Role</label>
          <input type="radio" name="role" value="jobseeker" />
          Job Seeker
          <input type="radio" name="role" value="hiring" />
          Hiring
        </aside>
        <aside style={mergerColumn}>
          <button>Submit</button>
        </aside>
      </form>
    </>
  );
};

export default Register;
