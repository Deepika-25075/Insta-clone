import React, { useEffect, useState } from "react";

function Post() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/posts")
      .then((response) => response.json())
      .then((data) => setPosts(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="container">
      {posts.length > 0 ? (
        posts.map((post) => (
          <div key={post.id} className="card mb-4 p-3">

            {/* USER INFO */}
            <div className="d-flex align-items-center mb-2">
              <img
                className="rounded-circle me-2"
                src={post.user?.profile_pic || "https://via.placeholder.com/40"}
                alt="dp"
                width="40"
                height="40"
              />
              <h6 className="mb-0">
                {post.user?.username || "unknown_user"}
              </h6>
            </div>

            {/* POST IMAGE */}
            <img
              className="img-fluid rounded"
              src={post.image}
              alt="post"
            />

            {/* ICONS */}
            <div className="d-flex gap-3 mt-2 fs-5">
              <i className="bi bi-heart"></i>
              <i className="bi bi-chat"></i>
              <i className="bi bi-send"></i>
            </div>

            {/* LIKES */}
            <div className="mt-2">
              <b>{post.likes || 0} likes</b>
            </div>

            {/* CAPTION */}
            <p className="mb-1">
              <b>{post.user?.username || "unknown_user"}</b>{" "}
              {post.caption || ""}
            </p>

          </div>
        ))
      ) : (
        <div>No posts available</div>
      )}
    </div>
  );
}

export default Post;