import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [subject1, setSubject1] = useState(0);
  const [subject2, setSubject2] = useState(0);
  const [subject3, setSubject3] = useState(0);
  const [subject4, setSubject4] = useState(0);
  const [subject5, setSubject5] = useState(0);
  const [students, setStudents] = useState([]);

  const [editingIndex, setEditingIndex] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [divisionFilter, setDivisionFilter] = useState("");

  const calculateDivision = (percentage) => {
    if (percentage >= 60) return "First";
    if (percentage >= 45) return "Second";
    if (percentage >= 33) return "Third";
    return "Fail";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const totalMarks =
      Number(subject1) +
      Number(subject2) +
      Number(subject3) +
      Number(subject4) +
      Number(subject5);
    const percentage = (totalMarks / 500) * 100;
    const division = calculateDivision(percentage);

    const studentData = {
      name,
      age,
      subject1,
      subject2,
      subject3,
      subject4,
      subject5,
      percentage: percentage.toFixed(2),
      division,
    };

    if (editingIndex !== null) {
      // Update existing record
      const updated = [...students];
      updated[editingIndex] = studentData;
      setStudents(updated);
      setEditingIndex(null);
    } else {
      // Add new record
      setStudents([...students, studentData]);
    }

    // Reset form
    setName("");
    setAge("");
    setSubject1(0);
    setSubject2(0);
    setSubject3(0);
    setSubject4(0);
    setSubject5(0);
  };

  const handleEdit = (index) => {
    const student = students[index];
    setName(student.name);
    setAge(student.age);
    setSubject1(student.subject1);
    setSubject2(student.subject2);
    setSubject3(student.subject3);
    setSubject4(student.subject4);
    setSubject5(student.subject5);
    setEditingIndex(index);
  };

  const handleDelete = (index) => {
    setStudents(students.filter((_, i) => i !== index));
  };

  const filteredStudents = students.filter((s) => {
    const matchesName = s.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDivision = divisionFilter
      ? s.division === divisionFilter
      : true;
    return matchesName && matchesDivision;
  });

  return (
    <div className="p-6">
      <h1 className="bg-black text-white p-3 text-2xl font-bold text-center">
        Student Data
      </h1>

      {/* Search & Filter */}
      <div className="flex gap-4 mt-4 mb-6">
        <input
          type="text"
          placeholder="Search by Name"
          className="border p-2 rounded"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          value={divisionFilter}
          onChange={(e) => setDivisionFilter(e.target.value)}
        >
          <option value="">All Divisions</option>
          <option value="First">First</option>
          <option value="Second">Second</option>
          <option value="Third">Third</option>
          <option value="Fail">Fail</option>
        </select>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="border p-5 rounded bg-gray-50 shadow-md"
      >
        <h3 className="text-2xl font-semibold mb-4">Enter Details</h3>

        <div className="flex flex-wrap gap-4 mb-4">
          <div>
            <label>Name:</label>
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              type="text"
              placeholder="Name"
              className="w-[200px] py-1 px-3 border ml-1"
              required
            />
          </div>

          <div>
            <label>Age:</label>
            <input
              onChange={(e) => setAge(e.target.value)}
              value={age}
              type="number"
              placeholder="Age"
              className="w-[100px] py-1 px-3 border ml-1"
              required
            />
          </div>
        </div>

        {/* Marks */}
        <div className="flex flex-wrap gap-4 mb-4">
          {[subject1, subject2, subject3, subject4, subject5].map(
            (val, idx) => (
              <div key={idx}>
                <label>Sub-{idx + 1}:</label>
                <input
                  onChange={(e) => {
                    const setters = [
                      setSubject1,
                      setSubject2,
                      setSubject3,
                      setSubject4,
                      setSubject5,
                    ];
                    setters[idx](e.target.value);
                  }}
                  value={val}
                  type="number"
                  placeholder={`Subject ${idx + 1}`}
                  className="w-[100px] py-1 px-3 border ml-1"
                  required
                />
              </div>
            )
          )}
        </div>

        <button
          className="py-1 px-4 bg-green-500 text-white font-semibold text-lg rounded-md"
          type="submit"
        >
          {editingIndex !== null ? "Update" : "Submit"}
        </button>
      </form>

      {/* Table */}
      <table className="w-full border mt-6">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Age</th>
            <th className="border px-4 py-2">Percentage</th>
            <th className="border px-4 py-2">Division</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student, index) => (
              <tr key={index} className="text-center">
                <td className="border px-4 py-2">{student.name}</td>
                <td className="border px-4 py-2">{student.age}</td>
                <td className="border px-4 py-2">{student.percentage}%</td>
                <td className="border px-4 py-2">{student.division}</td>
                <td className="border px-4 py-2 space-x-2">
                  <button
                    onClick={() => handleEdit(index)}
                    className="bg-blue-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center p-4">
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
