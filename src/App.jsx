import { useEffect, useState } from 'react';
import {
  listStudents,
  createStudent,
  updateStudent,
  deleteStudent
} from './api';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';

function formatDate(dateValue) {
  if (!dateValue) return '';
  return dateValue.length === 10 ? dateValue : dateValue.substring(0, 10);
}

function normalizeStudent(student) {
  return {
    ...student,
    dob: formatDate(student.dob)
  };
}

export default function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const loadStudents = async () => {
    try {
      const data = await listStudents();
      setStudents(data.map(normalizeStudent));
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSubmit = async (student) => {
    setStatus({ type: 'loading', message: 'Saving...' });
    try {
      if (editingStudent) {
        await updateStudent(student.nic, student);
        setStatus({ type: 'success', message: 'Student updated' });
      } else {
        await createStudent(student);
        setStatus({ type: 'success', message: 'Student created' });
      }
      setEditingStudent(null);
      await loadStudents();
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    }
  };

  const handleDelete = async (nic) => {
    if (!confirm('Delete this student?')) return;
    setStatus({ type: 'loading', message: 'Deleting...' });
    try {
      await deleteStudent(nic);
      setStatus({ type: 'success', message: 'Student deleted' });
      await loadStudents();
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    }
  };

  return (
    <div className="layout">
      <header>
        <h1>Student Manager</h1>
        <p>Manage student records via the Spring Boot backend.</p>
      </header>

      {status.type !== 'idle' && (
        <div className={`alert ${status.type}`}>
          {status.message}
        </div>
      )}

      <StudentForm
        onSubmit={handleSubmit}
        editingStudent={editingStudent}
        onCancelEdit={() => setEditingStudent(null)}
      />

      <StudentTable
        students={students}
        onEdit={(student) => setEditingStudent(student)}
        onDelete={handleDelete}
      />
    </div>
  );
}
