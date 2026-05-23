import { useState } from "react";
import Form from "../auth/Form";
import Style from "../auth/Form.module.css";

const AddToJob = () => {
  let [jobDetails, setJobDetails] = useState({
    title: "",
    description: "",
    experience: "",
    skills: "",
    company_name: "",
    salary: "",
    location: "",
  });
  let {
    title,
    description,
    experience,
    skills,
    company_name,
    salary,
    location,
  } = jobDetails;
  let jobData = [
    {
      name: "title",
      type: "text",
      state: title,
    },
    {
      name: "experience",
      type: "text",
      state: experience,
    },
    {
      name: "skills",
      type: "text",
      state: skills,
    },
    {
      name: "company_name",
      type: "text",
      state: company_name,
    },
    {
      name: "salary",
      type: "text",
      state: salary,
    },
    {
      name: "location",
      type: "text",
      state: location,
    },
  ];
  let handleChange = (e) => {
    let { value, name } = e.target;
    setJobDetails({ ...jobDetails, [name]: value });
  };
  let handleSubmit = (e) => {
    e.preventDefault();
    console.log(jobDetails);
  };
  let descriptionCss = {
    width: "80%",
    height: "100px",
    padding: "10px",
    borderRadius: "20px",
  };
  return (
    <>
      <aside>
        <h1>Job Posting Form</h1>
      </aside>
      <form action="" onSubmit={handleSubmit} className={Style.form}>
        <Form data={jobData} handleChange={handleChange} />
        <aside>
          <label htmlFor="">Description</label>
          <textarea
            name="description"
            id="description"
            onChange={handleChange}
            placeholder="Enter The Job Description"
            value={description}
            style={descriptionCss}
          ></textarea>
        </aside>
        <aside>
          <button>Submit</button>
        </aside>
      </form>
    </>
  );
};

export default AddToJob;
