import React, { useContext } from "react";
import UserContext from "./components/ui/Usercontext";

function Profile() {
  const { username, age } = useContext(UserContext);

  return (
    <div>
      <h1>Profile Details</h1>
      <h2>Name: {username}</h2>
      <h2>Age: {age}</h2>
    </div>
  );
}

export default Profile;