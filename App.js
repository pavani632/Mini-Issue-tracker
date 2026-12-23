
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");

  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [message, setMessage] = useState("");

  
const fetchIssues = async () => {
  try {
    setFetching(true);

    const response = await axios.get(
      "http://localhost:5000/issues",
      {
        params: {
          status: statusFilter,
          priority: priorityFilter
        }
      }
    );

    setIssues(response.data);

  } catch (error) {
    setMessage("Failed to fetch issues.");
  } finally {
    setFetching(false);
  }
};

 
 useEffect(() => {
  fetchIssues();
}, [statusFilter, priorityFilter]);

 
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setMessage("Please enter an issue title.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await axios.post("http://localhost:5000/issues", {
        title,
        description,
        priority
      });

      setMessage("Issue created successfully!");

      setTitle("");
      setDescription("");
      setPriority("Medium");

      
      fetchIssues();

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to create issue."
      );
    } finally {
      setLoading(false);
    }
  };

 
const handleStatusChange = async (id, newStatus) => {
  try {
    await axios.patch(`http://localhost:5000/issues/${id}`, {
      status: newStatus
    });

    setMessage("Issue status updated successfully!");

    fetchIssues();

  } catch (error) {
    setMessage("Failed to update issue status.");
  }
};

const handleDelete = async (id) => {
  try {
    await axios.delete(`http://localhost:5000/issues/${id}`);

    setMessage("Issue deleted successfully!");

    fetchIssues();

  } catch (error) {
    setMessage("Failed to delete issue.");
  }
};

  return (
    <div className="container">
      <h1>Mini Issue Tracker</h1>
      <p className="subtitle">
        Manage and track your issues easily
      </p>

      <div className="form-container">
        <h2>Create New Issue</h2>

        <form onSubmit={handleSubmit}>
          <label>Issue Title</label>

          <input
            type="text"
            placeholder="Enter issue title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <label>Description</label>

          <textarea
            placeholder="Enter issue description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <label>Priority</label>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create Issue"}
          </button>

          {message && <p>{message}</p>}
        </form>
      </div>

      
      <div className="issues-container">
        <h2>All Issues ({issues.length})</h2>
        <div className="filters">

  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
  >
    <option value="">All Statuses</option>
    <option value="Open">Open</option>
    <option value="In Progress">In Progress</option>
    <option value="Done">Done</option>
  </select>

  <select
    value={priorityFilter}
    onChange={(e) => setPriorityFilter(e.target.value)}
  >
    <option value="">All Priorities</option>
    <option value="Low">Low</option>
    <option value="Medium">Medium</option>
    <option value="High">High</option>
  </select>

</div>

        {fetching ? (
          <p>Loading issues...</p>
        ) : issues.length === 0 ? (
          <p>No issues found. Create your first issue!</p>
        ) : (
          issues.map((issue) => (
            <div className="issue-card" key={issue._id}>
              <h3>{issue.title}</h3>

              <p>{issue.description || "No description provided"}</p>

              <p>
                <strong>Priority:</strong> {issue.priority}
              </p>

             <p>
  <strong>Status:</strong>
  <select
    value={issue.status}
    onChange={(e) =>
      handleStatusChange(issue._id, e.target.value)
    }
  >
    <option value="Open">Open</option>
    <option value="In Progress">In Progress</option>
    <option value="Done">Done</option>
  </select>
</p>

              <p>
                <strong>Created:</strong>{" "}
                {new Date(issue.createdAt).toLocaleDateString()}
              </p>
              <button onClick={() => handleDelete(issue._id)}>
  Delete
</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
