import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './StudentForm.css';

const StudentForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id: '',
    name: '',
    dept: '',
    cgpa: ''
  });

  useEffect(() => {
    if (id) {
      fetch(`http://localhost:8080/api/students/${id}`)
        .then((res) => res.json())
        .then((data) => {
          setFormData({
            id: data.id,
            name: data.name,
            dept: data.dept,
            cgpa: data.cgpa
          });
        })
        .catch((err) => console.error("Failed to load student:", err));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = id
        ? `http://localhost:8080/api/students/${id}`
        : `http://localhost:8080/api/students`;

      const method = id ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          id: Number(formData.id),
          name: formData.name,
          dept: formData.dept,
          cgpa: Number(formData.cgpa)
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      alert(`Student ${id ? 'updated' : 'created'} successfully!`);
      navigate('/'); // Go back to panel
    } catch (error) {
      console.error('Error submitting student:', error);
      alert('Failed to save student.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-black mb-6 text-center">
          {id ? 'Update Student' : 'Create Student'}
        </h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="id" className="block text-sm font-medium text-gray-700 mb-1">ID</label>
            <input
              type="number"
              name="id"
              value={formData.id}
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded"
              required
              disabled={!!id} // prevent ID change during update
            />
          </div>

          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="dept" className="block text-sm font-medium text-gray-700 mb-1">Department</label>
            <input
              type="text"
              name="dept"
              value={formData.dept}
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded"
              required
            />
          </div>

          <div className="mb-6">
            <label htmlFor="cgpa" className="block text-sm font-medium text-gray-700 mb-1">CGPA</label>
            <input
              type="number"
              step="0.01"
              name="cgpa"
              value={formData.cgpa}
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded"
              required
            />
          </div>

          <button type="submit" className="skew-button">
            <span>{id ? 'Update' : 'Submit'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;
