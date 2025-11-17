export default function StudentTable({ students, onEdit, onDelete }) {
  return (
    <div className="card">
      <h2>Students</h2>
      {students.length === 0 ? (
        <p>No students yet.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>NIC</th>
                <th>Name</th>
                <th>DOB</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Gender</th>
                <th>Address</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.nic}>
                  <td>{student.nic}</td>
                  <td>{student.name}</td>
                  <td>{student.dob}</td>
                  <td>{student.email}</td>
                  <td>{student.phoneNumber}</td>
                  <td>{student.gender}</td>
                  <td>{student.address}</td>
                  <td>
                    <button onClick={() => onEdit(student)}>Edit</button>
                    <button className="danger" onClick={() => onDelete(student.nic)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
