import { useSelector } from "react-redux";

const MyProfile = () => {
  let singleUser = useSelector((state) => state.user.singleUser);
  return (
    <div>
      <h1>Name :{singleUser?.name}</h1>
      <p>Email: {singleUser?.email}</p>
      <p>Mobile No: {singleUser?.mobileNo}</p>
      <p>Gender:{singleUser?.gender}</p>
      <p>DOB:{singleUser?.dob}</p>
      <p>Role:{singleUser?.role}</p>
    </div>
  );
};

export default MyProfile;
