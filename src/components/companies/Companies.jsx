import { useSelector } from "react-redux";
import Style from "./Companies.module.css";
const Companies = () => {
  let jobs = useSelector((state) => state.jobs.jobs);
  let uniqueData = [...new Set(jobs?.map((value) => value.company_name))]
    .map((value) => value.toUpperCase())
    .sort();

  return (
    <section class={Style.companies}>
      {uniqueData?.map((company) => {
        return <p>{company}</p>;
      })}
    </section>
  );
};

export default Companies;
