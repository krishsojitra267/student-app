import React, { useEffect, useState } from "react";
import { db } from "../config/firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { Link } from "react-router-dom";

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const studentsCollectionRef = collection(db, "students");

  const getStudents = async () => {
    const data = await getDocs(studentsCollectionRef);
    setStudents(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "students", id));
    getStudents();
  };

  useEffect(() => { getStudents(); }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Students</h1>
      <Link to="/students/add" className="bg-green-500 text-white px-3 py-1 rounded mb-4 inline-block">Add Student</Link>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td className="border p-2">{student.name}</td>
              <td className="border p-2">{student.email}</td>
              <td className="border p-2 space-x-2">
                <Link className="bg-blue-500 px-2 py-1 rounded text-white" to={`/students/edit/${student.id}`}>Edit</Link>
                <button className="bg-red-500 px-2 py-1 rounded text-white" onClick={() => handleDelete(student.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
