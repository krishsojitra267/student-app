import React, { useState, useEffect } from "react";
import { db } from "../config/firebase";
import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";

const AddStudent = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const studentsCollectionRef = collection(db, "students");


  const getStudents = async () => {
    try {
      const data = await getDocs(studentsCollectionRef);
      setStudents(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  useEffect(() => {
    getStudents();
  }, []);

  
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !course.trim()) {
      setError("Please fill in all fields");
      setSuccess("");
      return;
    }

    try {
      await addDoc(studentsCollectionRef, {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        course: course.trim(),
      });
      setName("");
      setEmail("");
      setPhone("");
      setCourse("");
      setError("");
      setSuccess("Student added successfully!");
      getStudents(); 
      setTimeout(() => setSuccess(""), 3000); 
    } catch (err) {
      console.error("Error adding student:", err);
      setError("Failed to add student: " + err.message);
      setSuccess("");
    }
  };

  
  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "students", id));
      getStudents();
    } catch (err) {
      console.error("Error deleting student:", err);
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">Add New Student</h1>

        {error && <p className="bg-red-200 text-red-800 p-2 rounded mb-4">{error}</p>}
        {success && <p className="bg-green-200 text-green-800 p-2 rounded mb-4">{success}</p>}

        <form onSubmit={handleAdd} className="bg-white p-6 rounded shadow-md space-y-4">
          <div>
            <label className="block mb-1 font-medium">Name</label>
            <input
              type="text"
              placeholder="Enter student name"
              className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter student email"
              className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Phone</label>
            <input
              type="text"
              placeholder="Enter phone number"
              className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Course</label>
            <input
              type="text"
              placeholder="Enter course name"
              className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors"
          >
            Add Student
          </button>
        </form>

        
        <h2 className="text-2xl font-bold mt-10 mb-4 text-gray-700">Students List</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {students.length > 0 ? (
            students.map((student) => (
              <div key={student.id} className="bg-white p-4 rounded shadow-md flex justify-between items-center">
                <div>
                  <p className="font-semibold">{student.name}</p>
                  <p className="text-gray-600">{student.email}</p>
                  <p className="text-gray-600">{student.phone}</p>
                  <p className="text-gray-600">{student.course}</p>
                </div>
                <button
                  onClick={() => handleDelete(student.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            ))
          ) : (
            <p className="text-center col-span-full text-gray-500">No students added yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddStudent;
