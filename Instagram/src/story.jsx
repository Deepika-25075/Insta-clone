import React, { useEffect, useState } from "react";

function Story() {
  const [stories, setStories] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/stories")
      .then((res) => res.json())
      .then((data) => setStories(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div
      className="d-flex gap-3 mb-3 overflow-auto"
      style={{ marginTop: "5px" }} // ✅ 2px space from top
    >
      {stories.length > 0 ? (
        stories.map((story) => {
          const username =
            story.user?.username || story.username || "unknown";

          const profilePic =
            story.user?.profile_pic ||
            story.image ||
            "https://via.placeholder.com/60";

          return (
            <div key={story.id} className="text-center">
              
              {/* GRADIENT BORDER */}
              <div
                className="p-1 rounded-circle"
                style={{
                  background: "linear-gradient(45deg, orange, red, purple)"
                }}
              >
                {/* STORY IMAGE */}
                <img
                  src={profilePic}
                  className="rounded-circle"
                  width="60"
                  height="60"
                  alt="story"
                />
              </div>

              {/* USERNAME */}
              <p style={{ fontSize: "12px", marginTop: "5px" }}>
                {username.length > 8
                  ? username.substring(0, 8) + "..."
                  : username}
              </p>

            </div>
          );
        })
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default Story;