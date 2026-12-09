import { useState, useEffect } from "react";
import type { Student } from "../App";

interface Props {
  addStudent: (student: Student) => void;
  updateStudent: (student: Student) => void;
  editStudent: Student | null;
}

function StudentForm({
  addStudent,
  updateStudent,
  editStudent
}: Props) {

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");
  const [place, setPlace] = useState("");


  // Load selected student details for editing
  useEffect(() => {

    if (editStudent) {

      setName(editStudent.name);
      setAge(String(editStudent.age));
      setEmail(editStudent.email);
      setPhone(editStudent.phone);
      setCourse(editStudent.course);
      setPlace(editStudent.place);

    }

  }, [editStudent]);


  // Form Submit
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {

    e.preventDefault();

    if (!name || !age || !email || !phone || !course || !place) {

      alert("Please fill all fields");

      return;

    }

    const student: Student = {

      id: editStudent ? editStudent.id : Date.now(),

      name,
      age: Number(age),
      email,
      phone,
      course,
      place

    };


    if (editStudent) {

      updateStudent(student);

    } else {

      addStudent(student);

    }

    // Clear form
    setName("");
    setAge("");
    setEmail("");
    setPhone("");
    setCourse("");
    setPlace("");

  };


  return (

    <div className="form-container">

      <h2>{editStudent ? "Update Student" : "Add New Student"}</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        >

          <option value="">Select Course</option>
          <option value="React">React</option>
          <option value="Python">Python</option>
          <option value="Django">Django</option>
          <option value="Java">Java</option>
          <option value="PHP">PHP</option>

        </select>

        <input
          type="text"
          placeholder="Place"
          value={place}
          onChange={(e) => setPlace(e.target.value)}
        />

        <button type="submit">

          {editStudent ? "Update Student" : "Add Student"}

        </button>

      </form>

    </div>

  );

}

export default StudentForm;