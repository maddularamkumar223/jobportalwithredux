import { useEffect, useState } from "react";
import Form from "./../auth/Form";
import Style from "../auth/Form.module.css";
import { useNavigate, useParams } from "react-router-dom";
import { editUser } from "../../apiCalls/UserApi";
import { useDispatch, useSelector } from "react-redux";
import { codeChange } from "../../slice/UserSlice";

const EditProfile = () => {
  let { singleUser, code } = useSelector((state) => state.user);
  let [details, setDetails] = useState({
    name: singleUser?.name,
    email: singleUser?.email,
    mobileNo: singleUser?.mobileNo,
  });
  let { name, email, mobileNo } = details;
  let { id } = useParams();
  let dispatch = useDispatch();
  let handleChange = (e) => {
    let { name, value } = e.target;
    setDetails({ ...details, [name]: value });
  };
  let handleSubmit = (e) => {
    e.preventDefault();
    if (name === "" || email === "" || mobileNo === "") {
      alert("Fill All The FIelds");
    } else {
      console.log(details);
      dispatch(editUser({ id: id, data: details }));
    }
  };

  let navigate = useNavigate();
  useEffect(() => {
    if (code === 200) {
      navigate("/myProfile");
      dispatch(codeChange());
    }
  }, [code]);
  let editFormData = [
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
      name: "mobileNo",
      type: "tel",
      state: mobileNo,
    },
  ];
  return (
    <>
      <aside>
        <h1>Edit Form</h1>
      </aside>
      <form action="" onSubmit={handleSubmit} className={Style.form}>
        <Form data={editFormData} handleChange={handleChange} />
        <aside>
          <button>Submit</button>
        </aside>
      </form>
    </>
  );
};

export default EditProfile;
