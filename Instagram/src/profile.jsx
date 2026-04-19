import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [profile, setProfile] = useState({});
  const [username, setUsername] = useState("");
  const [profilePic, setProfilePic] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3000/profile")
      .then((res) => {
        setProfile(res.data);
        setUsername(res.data.username);
        setProfilePic(res.data.profilePic);
      })
      .catch((err) => console.log(err));
  }, []);

  const handleUpdate = () => {
    axios
      .put("http://localhost:3000/profile", {
        ...profile,
        username: username,
        profilePic: profilePic,
      })
      .then((res) => {
        setProfile(res.data);
      })
      .catch((err) => console.log(err));
  };

  return (
    <div style={{ padding: "30px" }}>
      <img
        src={profile.profilePic}
        alt="profile"
        style={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          objectFit: "cover",
        }}
      />

      <h2>{profile.username}</h2>

      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{
          display: "block",
          width: "300px",
          marginBottom: "15px",
          padding: "10px",
        }}
      />

      <input
        type="text"
        placeholder="Enter profile image path"
        value={profilePic}
        onChange={(e) => setProfilePic(e.target.value)}
        style={{
          display: "block",
          width: "300px",
          marginBottom: "15px",
          padding: "10px",
        }}
      />

      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}

export default Profile;