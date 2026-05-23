const Form = ({ data, handleChange }) => {
  return (
    <>
      {data.map((value) => {
        return (
          <aside key={value.name}>
            <label htmlFor={value.name}>{value.name}</label>
            <input
              type={value.type}
              onChange={handleChange}
              value={value.state}
              name={value.name}
              id={value.name}
              placeholder={`Enter Your ${value.name}`}
            />
          </aside>
        );
      })}
    </>
  );
};

export default Form;
