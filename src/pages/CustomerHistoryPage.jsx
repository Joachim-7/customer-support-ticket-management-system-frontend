import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { readError } from "../api/api";
import {
  deleteResolutionNote,
  getResolutionNotesByCustomer,
} from "../services/resolutionNoteService";

function CustomerHistoryPage() {
  const { accountNumber } = useParams();
  const [pageData, setPageData] = useState(null);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const loadNotes = useCallback((number) => {
    getResolutionNotesByCustomer(number)
      .then((response) => {
        setPageData({ accountNumber: number, notes: response.data });
      })
      .catch((error) => {
        setMessage(readError(error));
        setIsError(true);
        setPageData({ accountNumber: number, notes: null });
      });
  }, []);

  useEffect(() => {
    loadNotes(accountNumber);
  }, [accountNumber, loadNotes]);

  function removeNote(note) {
    if (!window.confirm("Delete this resolution note?")) {
      return;
    }

    deleteResolutionNote(note.id)
      .then((response) => {
        setMessage(response.data);
        setIsError(false);
        loadNotes(accountNumber);
      })
      .catch((error) => {
        setMessage(readError(error));
        setIsError(true);
        loadNotes(accountNumber);
      });
  }

  const currentData =
    pageData && pageData.accountNumber === accountNumber ? pageData : null;

  return (
    <main>
      <h2>Customer Resolution Notes</h2>

      {message && <p className={isError ? "error" : "success"}>{message}</p>}

      {!currentData ? (
        <p>Loading...</p>
      ) : currentData.notes === null ? null : currentData.notes.length === 0 ? (
        <p>No resolution note yet</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Resolved date</th>
              <th>Resolution type</th>
              <th>Description</th>
              <th>Minutes spent</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentData.notes.map((note) => (
              <tr key={note.id}>
                <td>{note.resolvedDate}</td>
                <td>{note.resolutionType}</td>
                <td>{note.description}</td>
                <td>{note.minutesSpent}</td>
                <td>
                  <button type="button" onClick={() => removeNote(note)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p>
        <Link to="/customers">Back to customers</Link>
      </p>
    </main>
  );
}

export default CustomerHistoryPage;
