import { useEffect, useState } from "react";
import { readError } from "../api/api";
import {
  getAllWorkstations,
  getFreeWorkstations,
  createWorkstation,
  updateWorkstation,
  deleteWorkstation,
} from "../services/workstationService";

function WorkstationPage() {
  const [workstations, setWorkstations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ stationNumber: "", name: "" });
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  function loadAllWorkstations() {
    getAllWorkstations()
      .then((response) => {
        setWorkstations(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setMessage(readError(error));
        setIsError(true);
        setLoading(false);
      });
  }

  function loadFreeWorkstations() {
    setLoading(true);
    getFreeWorkstations()
      .then((response) => {
        setWorkstations(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setMessage(readError(error));
        setIsError(true);
        setLoading(false);
      });
  }

  useEffect(() => {
    loadAllWorkstations();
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
      stationNumber: Number(form.stationNumber),
      name: form.name,
    };

    if (editId) {
      updateWorkstation(editId, data)
        .then((response) => {
          setMessage(response.data);
          setIsError(false);
          setForm({ stationNumber: "", name: "" });
          setEditId(null);
          loadAllWorkstations();
        })
        .catch((error) => {
          setMessage(readError(error));
          setIsError(true);
        });
    } else {
      createWorkstation(data)
        .then((response) => {
          setMessage(response.data);
          setIsError(false);
          setForm({ stationNumber: "", name: "" });
          loadAllWorkstations();
        })
        .catch((error) => {
          setMessage(readError(error));
          setIsError(true);
        });
    }
  }

  function editWorkstation(workstation) {
    setEditId(workstation.id);
    setForm({
      stationNumber: workstation.stationNumber,
      name: workstation.name,
    });
    setMessage("");
  }

  function cancelEdit() {
    setEditId(null);
    setForm({ stationNumber: "", name: "" });
    setMessage("");
  }

  function deleteWorkstationById(id) {
    if (!window.confirm("Delete this workstation?")) {
      return;
    }

    deleteWorkstation(id)
      .then((response) => {
        setMessage(response.data);
        setIsError(false);
        loadAllWorkstations();
      })
      .catch((error) => {
        setMessage(readError(error));
        setIsError(true);
      });
  }

  return (
    <main>
      <h2>Workstations</h2>

      <div>
        <button type="button" onClick={loadAllWorkstations}>
          All workstations
        </button>
        <button type="button" onClick={loadFreeWorkstations}>
          Free workstations
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          name="stationNumber"
          value={form.stationNumber}
          onChange={handleChange}
        />
        <input
          type="text"
          name="name"
          value={form.name}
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
              <th>stationNumber</th>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {workstations.map((workstation) => (
              <tr key={workstation.id}>
                <td>{workstation.stationNumber}</td>
                <td>{workstation.name}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => editWorkstation(workstation)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteWorkstationById(workstation.id)}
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

export default WorkstationPage;
