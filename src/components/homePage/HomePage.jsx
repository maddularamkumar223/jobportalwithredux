import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchJobs } from "../../apiCalls/JobPost";
import { Link, useNavigate } from "react-router-dom";

const HomePage = () => {
  let jobs = useSelector((state) => state.jobs.jobs);
  let dispatch = useDispatch();
  let navigate = useNavigate();
  let searchItem = useSelector((state) => state.jobFilter.searchItem);
  console.log(searchItem);
  useEffect(() => {
    dispatch(fetchJobs());
  }, []);

  let filterJobs = jobs?.filter((value) =>
    value.company_name.toLowerCase().includes(searchItem.toLowerCase()),
  );
  console.log(filterJobs);
  let sectionCss = {
    display: "flex",
    justifyContent: "space-evenly",
    padding: "10px",
    flexWrap: "wrap",
    gap: "20px",
  };

  let articleCss = {
    height: "400px",
    width: "400px",
    border: "2px solid",
    padding: "10px",
    borderRadius: "20px",
    display: "flex",
    justifyContent: "space-evenly",
    flexDirection: "column",
  };

  let buttonCss = {
    borderRadius: "20px",
    padding: "10px",
    fontSize: "20px",
    fontWeight: "500",
    backgroundColor: "seagreen",
    color: "white",
    width: "100%",
  };

  let pCss = {
    padding: "10px",
    fontSize: "20px",
    fontWeight: "500",
  };
  let strongCss = {
    fontSize: "25px",
  };

  let filterJobsData = () => {
    if (filterJobs?.length > 0) {
      return filterJobs;
    } else {
      return jobs;
    }
  };
  return (
    <section style={sectionCss}>
      {filterJobsData()?.map((value) => {
        return (
          <article style={articleCss}>
            <p style={pCss}>
              Company Name:{" "}
              <strong style={strongCss}>{value.company_name}</strong>
            </p>
            <p style={pCss}>Job Title : {value.title}</p>
            <p style={pCss}>Experience: {value.experience}</p>
            <p style={pCss}>Location: {value.location}</p>
            <p style={pCss}>Salary: {value.salary}</p>
            <p style={pCss}>
              Description: {value.description.slice(0, 40)}{" "}
              <Link to={`/singleJOb/${value.id}`}>view more ...</Link>
            </p>
            <button
              style={buttonCss}
              onClick={() => {
                navigate(`/singleJOb/${value.id}`);
              }}
            >
              Apply
            </button>
          </article>
        );
      })}
    </section>
  );
};

export default HomePage;
