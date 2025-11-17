const API_BASE = '/api/students';

const handleResponse = async (res) => {
  if (!res.ok) {
    const message = await res.text();
    throw new Error(message || 'Request failed');
  }
  if (res.status === 204) {
    return null;
  }
  return res.json();
};

export const listStudents = () => fetch(API_BASE).then(handleResponse);

export const getStudent = (nic) => fetch(`${API_BASE}/${nic}`).then(handleResponse);

export const createStudent = (student) =>
  fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student)
  }).then(handleResponse);

export const updateStudent = (nic, student) =>
  fetch(`${API_BASE}/${nic}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student)
  }).then(handleResponse);

export const deleteStudent = (nic) =>
  fetch(`${API_BASE}/${nic}`, {
    method: 'DELETE'
  }).then(handleResponse);
