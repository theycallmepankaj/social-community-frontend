import { useState } from "react";
import API from "../services/api";

function IdeaForm({ onSuccess }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/ideas", { title, description });
      setTitle("");
      setDescription("");
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error(error);
      alert("Error posting idea!");
    }
  };

  return (
    <div className="d-flex justify-content-center my-4">
      <form
        onSubmit={handleSubmit}
        className="card shadow-lg p-4"
        style={{ width: "500px", borderRadius: "15px", backgroundColor: "#f8f9fa" }}
      >
        <h4 className="text-center mb-3 text-primary fw-bold">Share Your Idea</h4>

        <div className="mb-3">
          <label className="form-label fw-semibold">Title</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter idea title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ borderRadius: "10px" }}
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Description</label>
          <textarea
            className="form-control"
            placeholder="Describe your idea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows="4"
            style={{ borderRadius: "10px" }}
          ></textarea>
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100 fw-bold"
          style={{ borderRadius: "10px" }}
        >
          Post Idea
        </button>
      </form>
    </div>
  );
}

export default IdeaForm;
