import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FeedbackContext } from "../context/FeedbackContext";

function CreateFeedback() {
  const { addFeedback } = useContext(FeedbackContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    addFeedback({
      id: Date.now(),
      title,
      description,
      date: new Date().toLocaleDateString(),
    });

    navigate("/dashboard");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "30px auto" }}>
      <h2>Create Feedback</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br /><br />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default CreateFeedback;
