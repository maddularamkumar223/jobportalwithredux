import { useSelector } from "react-redux";
import Style from "../jobPost/SingleJob.module.css";

const MyProfile = () => {
  let singleUser = useSelector((state) => state.user.singleUser);
  let asideCss = {
    display: "flex",
    justifyContent: "space-evenly",
    padding: "10px",
    width: "90%",
    gap: "10px",
  };
  return (
    <div className={Style.job}>
      <h1>Name :{singleUser?.name}</h1>
      <p>Email: {singleUser?.email}</p>
      <p>Mobile No: {singleUser?.mobileNo}</p>
      <p>Gender:{singleUser?.gender}</p>
      <p>DOB:{singleUser?.dob}</p>
      <p>Role:{singleUser?.role}</p>
      <aside style={asideCss}>
        <button>Edit</button>
        <button style={{ backgroundColor: "red" }}>Delete</button>
      </aside>
    </div>
  );
};

export default MyProfile;
