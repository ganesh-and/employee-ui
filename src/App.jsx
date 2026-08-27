import { useState, useEffect } from 'react';

function App() {
  const [employees, setEmployees] = useState([]);
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [salary, setSalary] = useState("");

  const loadEmployees = () => {
    fetch('http://localhost:8080/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'admin123' })
    })
      .then(response => response.text())
      .then(token => {
        return fetch('http://localhost:8080/employees', {
          headers: { 'Authorization': 'Bearer ' + token }
        });
      })
      .then(response => response.json())
      .then(data => setEmployees(data))
      .catch(error => console.log("Error:", error));
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleSubmit = () => {
    const employee = {
      id: parseInt(id),
      name: name,
      salary: parseInt(salary)
    };

    fetch('http://localhost:8080/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'admin123' })
    })
      .then(response => response.text())
      .then(token => {
        return fetch('http://localhost:8080/employees', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
          },
          body: JSON.stringify(employee)
        });
      })
      .then(response => response.json())
      .then(() => {
        setId("");
        setName("");
        setSalary("");
        loadEmployees();
      })
      .catch(error => console.log("Error:", error));
  };

  const handleDelete = (employeeId) => {
    fetch('http://localhost:8080/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'admin123' })
    })
      .then(response => response.text())
      .then(token => {
        return fetch('http://localhost:8080/employees/' + employeeId, {
          method: 'DELETE',
          headers: { 'Authorization': 'Bearer ' + token }
        });
      })
      .then(() => loadEmployees())
      .catch(error => console.log("Error:", error));
  };

  return (
    <div>
      <h1>Employee Manager</h1>

      <h2>Add Employee</h2>
      <div>
        <input placeholder="ID" value={id} onChange={(e) => setId(e.target.value)} />
      </div>
      <div>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <input placeholder="Salary" value={salary} onChange={(e) => setSalary(e.target.value)} />
      </div>
      <button onClick={handleSubmit}>Add Employee</button>

      <h2>All Employees ({employees.length})</h2>
      {employees.map(emp => (
        <div key={emp.id}>
          <p>
            {emp.name} — {emp.salary}
            <button onClick={() => handleDelete(emp.id)}>Delete</button>
          </p>
        </div>
      ))}
    </div>
  );
}

export default App;