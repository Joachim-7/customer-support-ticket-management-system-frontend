import { useEffect, useState } from "react";
import { Link } from "react-router";
import { readError } from "../api/api";
import {
  getAllSupportAgents,
  createSupportAgent,
  updateSupportAgent,
  deleteSupportAgent,
} from "../services/supportAgentService";

function SupportAgentPage() {
  const [supportAgents, setSupportAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  function loadSupportAgents() {
    getAllSupportAgents()
      .then((response) => {
        setSupportAgents(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setMessage(readError(error));
        setIsError(true);
        setLoading(false);
      });
  }

  useEffect(() => {
    loadSupportAgents();
  }, []);

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const data = {
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
    };

    if (editId) {
      updateSupportAgent(editId, data)
        .then((response) => {
          setMessage(response.data);
          setIsError(false);
          setForm({ firstName: "", lastName: "", email: "" });
          setEditId(null);
          loadSupportAgents();
        })
        .catch((error) => {
          setMessage(readError(error));
          setIsError(true);
        });
    } else {
      createSupportAgent(data)
        .then((response) => {
          setMessage(response.data);
          setIsError(false);
          setForm({ firstName: "", lastName: "", email: "" });
          loadSupportAgents();
        })
        .catch((error) => {
          setMessage(readError(error));
          setIsError(true);
        });
    }
  }

  function editSupportAgent(agent) {
    setEditId(agent.id);
    setForm({
      firstName: agent.firstName,
      lastName: agent.lastName,
      email: agent.email,
    });
    setMessage("");
  }

  function cancelEdit() {
    setEditId(null);
    setForm({ firstName: "", lastName: "", email: "" });
    setMessage("");
  }

  function deleteSupportAgentById(id) {
    if (!window.confirm("Delete this support agent?")) {
      return;
    }

    deleteSupportAgent(id)
      .then((response) => {
        setMessage(response.data);
        setIsError(false);
        loadSupportAgents();
      })
      .catch((error) => {
        setMessage(readError(error));
        setIsError(true);
      });
  }

  return (
    <main>
      <h2>Support Agents</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
        />
        <input
          type="text"
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
        />
        <input
          type="text"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
        <button type="submit">{editId ? "Update" : "Save"}</button>
        {editId && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>

      {message && (
        <p className={isError ? "error" : "success"}>{message}</p>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>First name</th>
              <th>Last name</th>
              <th>Email</th>
              <th>Workstation</th>
              <th>Support areas</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {supportAgents.map((agent) => (
              <tr key={agent.id}>
                <td>
                  <Link to={"/support-agents/" + agent.id}>
                    {agent.firstName}
                  </Link>
                </td>
                <td>{agent.lastName}</td>
                <td>{agent.email}</td>
                <td>{agent.workstation ? agent.workstation.stationNumber : "-"}</td>
                <td>
                  {agent.supportAreas
                    .map((area) => area.name)
                    .join(", ")}
                </td>
                <td>
                  <button type="button" onClick={() => editSupportAgent(agent)}>
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteSupportAgentById(agent.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}

export default SupportAgentPage;
