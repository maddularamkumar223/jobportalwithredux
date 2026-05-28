import { useDispatch, useSelector } from "react-redux";
import Style from "../jobPost/SingleJob.module.css";
import { useNavigate } from "react-router-dom";
import { deleteUser } from "../../apiCalls/UserApi";
import { emptySingleUser } from "../../slice/UserSlice";

const MyProfile = () => {
  let singleUser = useSelector((state) => state.user.singleUser);
  let asideCss = {
    display: "flex",
    justifyContent: "space-evenly",
    padding: "10px",
    width: "90%",
    gap: "10px",
  };
  let navigate = useNavigate();
  let disPatch = useDispatch();

  let deleteData = (id) => {
    let confirmMesg = window.confirm("Are You want To Delete Your Account");
    if (confirmMesg === true) {
      disPatch(deleteUser(id));
      disPatch(emptySingleUser());
      navigate("/");
    }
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
        <button onClick={() => navigate(`/editForm/${singleUser?.id}`)}>
          Edit
        </button>
        <button
          style={{ backgroundColor: "red" }}
          onClick={() => {
            deleteData(singleUser.id);
          }}
        >
          Delete
        </button>
      </aside>
    </div>
  );
};

export default MyProfile;
