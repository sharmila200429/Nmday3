import { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    id: "",
    name: "",
    department: "",
    age: ""
  });

  // Fetch students from backend
  useEffect(() => {
    fetch("http://localhost:3000/students")
      .then(res => res.json())
      .then(data => setStudents(data))
      .catch(err => console.log(err));
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add new student
  const addStudent = (e) => {
    e.preventDefault();

    fetch("http://localhost:3000/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
    .then(res => res.json())
    .then(() => {
      setStudents([...students, form]); // update UI
      setForm({ id: "", name: "", department: "", age: "" }); // clear form
    })
    .catch(err => console.log(err));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Student Management System</h2>

      <form onSubmit={addStudent} style={{ marginBottom: "20px" }}>
        <input 
          name="id" 
          placeholder="ID" 
          value={form.id} 
          onChange={handleChange} 
          style={{ marginRight: "5px" }}
        />
        <input 
          name="name" 
          placeholder="Name" 
          value={form.name} 
          onChange={handleChange} 
          style={{ marginRight: "5px" }}
        />
        <input 
          name="department" 
          placeholder="Department" 
          value={form.department} 
          onChange={handleChange} 
          style={{ marginRight: "5px" }}
        />
        <input 
          name="age" 
          placeholder="Age" 
          value={form.age} 
          onChange={handleChange} 
          style={{ marginRight: "5px" }}
        />
        <button type="submit">Add Student</button>
      </form>

      <h3>Student List:</h3>
      <ul>
        {students.map(s => (
          <li key={s.id}>
            {s.id} - {s.name} - {s.department} - {s.age}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
