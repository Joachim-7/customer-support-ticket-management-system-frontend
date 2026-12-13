import { useEffect, useState } from "react";
import { readError } from "../api/api";
import {
  getAllSupportAreas,
  createSupportArea,
  updateSupportArea,
  deleteSupportArea,
} from "../services/supportAreaService";

function SupportAreaPage() {
  const [supportAreas, setSupportAreas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  function loadSupportAreas() {
    getAllSupportAreas()
      .then((response) => {
        setSupportAreas(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setMessage(readError(error));
        setIsError(true);
        setLoading(false);
      });
  }

  useEffect(() => {
    loadSupportAreas();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();

    if (editId) {
      updateSupportArea(editId, { name })
        .then((response) => {
          setMessage(response.data);
          setIsError(false);
          setName("");
          setEditId(null);
          loadSupportAreas();
        })
        .catch((error) => {
          setMessage(readError(error));
          setIsError(true);
        });
    } else {
      createSupportArea({ name })
        .then((response) => {
          setMessage(response.data);
          setIsError(false);
          setName("");
          loadSupportAreas();
        })
        .catch((error) => {
          setMessage(readError(error));
          setIsError(true);
        });
    }
  }

  function editSupportArea(area) {
    setEditId(area.id);
    setName(area.name);
    setMessage("");
  }

  function cancelEdit() {
    setEditId(null);
    setName("");
    setMessage("");
  }

  function deleteArea(id) {
    if (!window.confirm("Delete this support area?")) {
      return;
    }

    deleteSupportArea(id)
      .then((response) => {
        setMessage(response.data);
        setIsError(false);
        loadSupportAreas();
      })
      .catch((error) => {
        setMessage(readError(error));
        setIsError(true);
      });
  }

  return (
    <main>
      <h2>Support Areas</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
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
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {supportAreas.map((area) => (
              <tr key={area.id}>
                <td>{area.name}</td>
                <td>
                  <button type="button" onClick={() => editSupportArea(area)}>
                    Edit
                  </button>
                  <button type="button" onClick={() => deleteArea(area.id)}>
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

export default SupportAreaPage;
