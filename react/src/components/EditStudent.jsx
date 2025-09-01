import React, { useState, useEffect } from "react";
import { db } from "../config/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useNavigate, useParams } from "react-router-dom";

const EditStudent = () => {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudent = async () => {
      const studentDoc = await getDoc(doc(db, "students", id));
      if (studentDoc.exists()) {
        setName(studentDoc.data().name);
        setEmail(studentDoc.data().email);
      }
    };
    fetchStudent();
  }, [id]);

  const handleEdit = async (e) => {
    e.preventDefault();
    await updateDoc(doc(db, "students", id), { name, email });
    navigate("/students");
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Edit Student</h1>
      <form onSubmit={handleEdit} className="space-y-4 max-w-md">
        <input type="text" placeholder="Name" className="w-full border p-2 rounded" value={name} onChange={(e) => setName(e.target.value)} required />
        <input type="email" placeholder="Email" className="w-full border p-2 rounded" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Update Student</button>
      </form>
    </div>
  );
};

export default EditStudent;
