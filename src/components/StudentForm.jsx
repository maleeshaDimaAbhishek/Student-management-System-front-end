import { useEffect, useState } from 'react';

const emptyStudent = {
  nic: '',
  name: '',
  dob: '',
  address: '',
  email: '',
  phoneNumber: '',
  gender: ''
};

export default function StudentForm({ onSubmit, editingStudent, onCancelEdit }) {
  const [student, setStudent] = useState(emptyStudent);

  useEffect(() => {
    if (editingStudent) {
      setStudent({
        ...editingStudent,
        dob: editingStudent.dob ?? ''
      });
    } else {
      setStudent(emptyStudent);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(student);
  };

  const isEditing = Boolean(editingStudent);

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>{isEditing ? 'Update Student' : 'Add Student'}</h2>
      <div className="grid">
        <label>
          NIC
          <input
            name="nic"
            value={student.nic}
            onChange={handleChange}
            placeholder="NIC"
            required
            disabled={isEditing}
          />
        </label>
        <label>
          Name
          <input name="name" value={student.name} onChange={handleChange} required />
        </label>
        <label>
          Date of Birth
          <input type="date" name="dob" value={student.dob} onChange={handleChange} required />
        </label>
        <label>
          Address
          <input name="address" value={student.address} onChange={handleChange} required />
        </label>
        <label>
          Email
          <input type="email" name="email" value={student.email} onChange={handleChange} required />
        </label>
        <label>
          Phone Number
          <input name="phoneNumber" value={student.phoneNumber} onChange={handleChange} required />
        </label>
        <label>
          Gender
          <select name="gender" value={student.gender} onChange={handleChange} required>
            <option value="">Select...</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </label>
      </div>
      <div className="actions">
        <button type="submit" className="primary">
          {isEditing ? 'Update' : 'Create'}
        </button>
        {isEditing && (
          <button type="button" className="secondary" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
