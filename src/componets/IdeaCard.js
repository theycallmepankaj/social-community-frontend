import { useState } from "react";
import { motion } from "framer-motion";
import API from "../services/api";

function IdeaCard({ idea, refreshIdeas }) {
  const [comment, setComment] = useState("");

  const handleComment = async (e) => {
    e.preventDefault();
    try {
      await API.post(`/comments/${idea?._id}`, { text: comment });
      setComment("");
      if (refreshIdeas) refreshIdeas(); // reload ideas with new comments
    } catch (err) {
      console.error(err);
      alert("Error posting comment");
    }
  };

  return (
    <motion.div
      className="card mb-4 shadow-lg border-0"
      style={{
        borderRadius: "20px",
        background: "linear-gradient(135deg, #ffffff, #f9fbff)",
      }}
      whileHover={{ scale: 1.02 }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="card-body">
        {/* Title */}
        <h4
          className="card-title fw-bold mb-2"
          style={{ color: "#0d6efd", letterSpacing: "0.5px" }}
        >
          {idea.title}
        </h4>

        {/* Description */}
        <p className="card-text text-dark">{idea.description}</p>

        {/* Author */}
        <p className="text-muted mb-3" style={{ fontSize: "0.9rem" }}>
          By: <strong>{idea.user?.username || "Anonymous"}</strong>
        </p>

        {/* Comments Section */}
        <motion.div
          className="mt-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h6 className="fw-semibold mb-3 text-secondary">
            💬 Comments ({idea.comments?.length || 0})
          </h6>

          {/* Comment List */}
          <div
            className="p-2 mb-3"
            style={{
              maxHeight: "200px",
              overflowY: "auto",
              borderRadius: "10px",
              backgroundColor: "#f8f9fa",
            }}
          >
            {idea.comments?.length > 0 ? (
              idea.comments.map((c) => (
                <motion.div
                  key={c._id}
                  className="p-2 mb-2"
                  style={{
                    borderRadius: "10px",
                    backgroundColor: "#ffffff",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <strong style={{ color: "#0d6efd" }}>
                    {c.user?.username || "Anon"}:
                  </strong>{" "}
                  {c.text}
                </motion.div>
              ))
            ) : (
              <p className="text-muted">No comments yet. Be the first!</p>
            )}
          </div>

          {/* Comment Form */}
          <form onSubmit={handleComment} className="d-flex">
            <input
              type="text"
              className="form-control me-2 shadow-sm"
              placeholder="Write a comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
              style={{ borderRadius: "12px" }}
            />
            <motion.button
              type="submit"
              className="btn btn-primary fw-bold shadow-sm"
              style={{
                borderRadius: "12px",
                background: "linear-gradient(90deg, #0d6efd, #0ab1ff)",
                border: "none",
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Post
            </motion.button>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default IdeaCard;
