import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function StudentPanel() {
  const [students, setStudents] = useState([]);
  const [sortBy, setSortBy] = useState("");
  const navigate = useNavigate();

  const fetchStudents = (sortField = "") => {
    const url = sortField
      ? `http://localhost:8080/api/students?sortBy=${sortField}`
      : `http://localhost:8080/api/students`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.error("Error fetching students:", err));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSortChange = (e) => {
    const value = e.target.value;
    setSortBy(value);
    fetchStudents(value);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-black">Student Panel</h1>

      {/* Radio Buttons */}
      <div className="flex justify-center mb-6 gap-4 flex-wrap">
        <label>
          <input
            type="radio"
            name="sort"
            value=""
            checked={sortBy === ""}
            onChange={handleSortChange}
          />
          <span className="ml-2">None</span>
        </label>
        <label>
          <input
            type="radio"
            name="sort"
            value="id"
            checked={sortBy === "id"}
            onChange={handleSortChange}
          />
          <span className="ml-2">Sort by ID</span>
        </label>
        <label>
          <input
            type="radio"
            name="sort"
            value="name"
            checked={sortBy === "name"}
            onChange={handleSortChange}
          />
          <span className="ml-2">Sort by Name</span>
        </label>
        <label>
          <input
            type="radio"
            name="sort"
            value="dept"
            checked={sortBy === "dept"}
            onChange={handleSortChange}
          />
          <span className="ml-2">Sort by Department</span>
        </label>
        <label>
          <input
            type="radio"
            name="sort"
            value="cgpa"
            checked={sortBy === "cgpa"}
            onChange={handleSortChange}
          />
          <span className="ml-2">Sort by CGPA</span>
        </label>
      </div>

      {/* Student List */}
      <div className="grid gap-4">
        {students.map((student) => (
          <div
            key={student.id}
            className="bg-white rounded-2xl shadow-md p-4 sm:p-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
          >
            <div className="text-black">
              <p className="text-base sm:text-lg font-semibold">ID: {student.id}</p>
              <p>Name: {student.name}</p>
              <p>Department: {student.dept}</p>
              <p>CGPA: {student.cgpa}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
              <button
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded w-full sm:w-auto"
                onClick={() => navigate(`/form/${student.id}`)}
              >
                Update
              </button>
              <button
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded w-full sm:w-auto"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentPanel;
