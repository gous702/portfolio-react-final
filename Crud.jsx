import { useState } from "react";

function Crud() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const addStudent = () => {
    if (name.trim() === "") return;

    if (editIndex !== null) {
      const updated = [...students];
      updated[editIndex] = name;
      setStudents(updated);
      setEditIndex(null);
    } else {
      setStudents([...students, name]);
    }

    setName("");
  };

  const editStudent = (index) => {
    setName(students[index]);
    setEditIndex(index);
  };

  const deleteStudent = (index) => {
    setStudents(students.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h2 className="mb-4">CRUD – Student Manager</h2>

      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <button className="btn btn-primary mb-3" onClick={addStudent}>
        {editIndex !== null ? "Update Student" : "Add Student"}
      </button>

      <ul className="list-group">
        {students.map((student, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-between"
          >
            {student}
            <div>
              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => editStudent(index)}
              >
                Edit
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteStudent(index)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Crud;
