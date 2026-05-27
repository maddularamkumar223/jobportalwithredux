import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Style from "./SingleJob.module.css";

const ViewSingleJob = () => {
  let { id } = useParams();
  let jobs = useSelector((state) => state.jobs.jobs);
  let findJob = jobs?.find((value) => value.id === id);
  return (
    <section class={Style.job}>
      <p>Company Name: {findJob?.company_name}</p>
      <p>Location: {findJob?.location}</p>
      <p>Salary: {findJob?.salary}</p>
      <p>Skills: {findJob?.skills}</p>
      <p>Description: {findJob?.description}</p>
      <p>Experiences: {findJob?.experience}</p>
      <button>Apply</button>
    </section>
  );
};

export default ViewSingleJob;
