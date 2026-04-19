import React, { useState, useEffect } from "react";

function Sugges() {
  const [profile, setProfile] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/profile")
      .then((res) => res.json())
      .then((data) => setProfile(data))
      .catch((err) => console.log(err));

    fetch("http://localhost:3000/suggestions")
      .then((res) => res.json())
      .then((data) => setSuggestions(data))
      .catch((err) => console.log(err));
  }, []);

  // 🔥 Follow toggle
  const handleFollow = (id) => {
    const updated = suggestions.map((user) =>
      user.id === id
        ? { ...user, isFollowing: !user.isFollowing }
        : user
    );
    setSuggestions(updated);
  };

  return (
    <div className="p-3">

      {/* PROFILE */}
      {profile ? (
        <div className="d-flex align-items-center mb-3">
          <img
            src={profile.profile_pic}
            className="rounded-circle me-2"
            width="40"
            height="40"
            alt="dp"
          />
          <h6 className="mb-0">{profile.username}</h6>
          <span className="ms-auto text-primary" style={{ cursor: "pointer" }}>
            Switch
          </span>
        </div>
      ) : (
        <p>Loading...</p>
      )}

      {/* HEADER */}
      <div className="d-flex mb-2">
        <p className="mb-0">Suggested for you</p>
        <b className="ms-auto">See All</b>
      </div>

      {/* SUGGESTIONS */}
      {suggestions.map((s) => (
        <div key={s.id} className="d-flex align-items-center mb-3">

          <img
            src={s.profile_pic}
            className="rounded-circle me-2"
            width="40"
            height="40"
            alt="dp"
          />

          <span>{s.username}</span>

          {/* FOLLOW BUTTON */}
          <span
            className="ms-auto text-primary"
            style={{ cursor: "pointer" }}
            onClick={() => handleFollow(s.id)}
          >
            {s.isFollowing ? "Following" : "Follow"}
          </span>
        </div>
      ))}
    </div>
  );
}

export default Sugges;