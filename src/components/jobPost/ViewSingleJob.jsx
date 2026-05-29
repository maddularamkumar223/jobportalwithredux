import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Style from "./SingleJob.module.css";
import { addNotifications } from "./../../apiCalls/Notifications";

const ViewSingleJob = () => {
  let { id } = useParams();
  let jobs = useSelector((state) => state.jobs.jobs);
  let singleUser = useSelector((state) => state.user?.singleUser);
  let findJob = jobs?.find((value) => value.id === id);
  let dispatch = useDispatch();

  let applyForJob = (id, company_name, role) => {
    let details = {
      jobId: id,
      company_name: company_name,
      role: role,
      userId: singleUser.id,
    };

    dispatch(addNotifications(details));
  };
  return (
    <section class={Style.job}>
      <p>Company Name: {findJob?.company_name}</p>
      <p>Location: {findJob?.location}</p>
      <p>Role: {findJob?.title}</p>
      <p>Salary: {findJob?.salary}</p>
      <p>Skills: {findJob?.skills}</p>
      <p>Description: {findJob?.description}</p>
      <p>Experiences: {findJob?.experience}</p>
      <button
        onClick={() =>
          applyForJob(findJob.id, findJob.company_name, findJob.title)
        }
      >
        Apply
      </button>
    </section>
  );
};

export default ViewSingleJob;
