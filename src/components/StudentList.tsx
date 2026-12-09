import type { Student } from "../App";

interface Props {

  students: Student[];

  deleteStudent: (id: number) => void;

  handleEdit: (student: Student) => void;

}

function StudentList({
  students,
  deleteStudent,
  handleEdit
}: Props) {

  return (

    <div className="table-container">

      <h2>Student List</h2>

      <table>

        <thead>

          <tr>

            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Course</th>
            <th>Place</th>
            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {students.length > 0 ? (

            students.map((student) => (

              <tr key={student.id}>

                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.email}</td>
                <td>{student.phone}</td>
                <td>{student.course}</td>
                <td>{student.place}</td>

                <td>

                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(student)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteStudent(student.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))

          ) : (

            <tr>
              <td colSpan={8}>No Students Found</td>
            </tr>

          )}

        </tbody>

      </table>

    </div>

  );

}

export default StudentList;