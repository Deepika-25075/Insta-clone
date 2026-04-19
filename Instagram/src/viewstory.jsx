import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ViewStory() {
  const { id } = useParams();
  const [story, setStory] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/stories/${id}`)
      .then((res) => res.json())
      .then((data) => setStory(data))
      .catch((err) => console.log(err));
  }, [id]);

  // ✅ Safe data handling
  const image =
    story?.image ||
    story?.user?.profile_pic ||
    "https://via.placeholder.com/300";

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      {story ? (
        <img
          src={image}
          alt="story"
          className="img-fluid rounded"
          style={{ maxHeight: "90vh" }}
        />
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default ViewStory;