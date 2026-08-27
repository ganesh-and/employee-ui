function Employee(props) {
  return (
    <div>
      <h3>{props.name}</h3>
      <p>Department: {props.department}</p>
      <p>Salary: {props.salary}</p>
    </div>
  );
}

export default Employee;