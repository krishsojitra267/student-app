import React from "react";
import { auth } from "../config/firebase";

const Profile = () => {
  const user = auth.currentUser;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Profile</h1>
      <p><strong>Email:</strong> {user?.email}</p>
    </div>
  );
};

export default Profile;
