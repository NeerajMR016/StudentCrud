import { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

export interface Student {
  id: number;
  name: string;
  age: number;
  email: string;
  phone: string;
  course: string;
  place: string;
}

function App() {

  const [students, setStudents] = useState<Student[]>([]);

  const [editStudent, setEditStudent] = useState<Student | null>(null);

  const [search, setSearch] = useState("");

  // Load students from LocalStorage
  useEffect(() => {

    const savedStudents = localStorage.getItem("students");

    if (savedStudents) {
      setStudents(JSON.parse(savedStudents));
    }

  }, []);

  // Save students to LocalStorage
  useEffect(() => {

    localStorage.setItem("students", JSON.stringify(students));

  }, [students]);


  // Add Student
  const addStudent = (student: Student) => {

    setStudents([...students, student]);

  };


  // Update Student
  const updateStudent = (student: Student) => {

    const updatedStudents = students.map((item) =>
      item.id === student.id ? student : item
    );

    setStudents(updatedStudents);

    setEditStudent(null);

  };


  // Delete Student
  const deleteStudent = (id: number) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {

      const filteredStudents = students.filter(
        (student) => student.id !== id
      );

      setStudents(filteredStudents);

    }

  };


  // Edit Student
  const handleEdit = (student: Student) => {

    setEditStudent(student);

  };


  // Search Student
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );


  return (

    <div className="container">

      <h1>Student Management System</h1>

      <StudentForm
        addStudent={addStudent}
        updateStudent={updateStudent}
        editStudent={editStudent}
      />

      <div className="search-box">

        <input
          type="text"
          placeholder="Search student by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <StudentList
        students={filteredStudents}
        deleteStudent={deleteStudent}
        handleEdit={handleEdit}
      />

    </div>

  );

}

export default App;