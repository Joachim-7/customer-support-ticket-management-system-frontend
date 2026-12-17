import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { readError } from "../api/api";
import { createResolutionNote } from "../services/resolutionNoteService";
import { getTicketById } from "../services/ticketService";

function TicketDetailPage() {
  const { id } = useParams();
  const [pageData, setPageData] = useState(null);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [form, setForm] = useState({
    resolutionType: "",
    description: "",
    minutesSpent: "",
  });

  useEffect(() => {
    let active = true;

    getTicketById(id)
      .then((response) => {
        if (active) {
          setPageData({ id, ticket: response.data });
        }
      })
      .catch((error) => {
        if (active) {
          setMessage(readError(error));
          setIsError(true);
          setPageData({ id, ticket: null });
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const data = {
      ...form,
      minutesSpent: Number(form.minutesSpent),
    };

    createResolutionNote(id, data)
      .then((response) => {
        setMessage(response.data);
        setIsError(false);
        setForm({
          resolutionType: "",
          description: "",
          minutesSpent: "",
        });
      })
      .catch((error) => {
        setMessage(readError(error));
        setIsError(true);
      });
  }

  const currentData = pageData && pageData.id === id ? pageData : null;

  return (
    <main>
      <h2>Ticket Details</h2>

      {message && <p className={isError ? "error" : "success"}>{message}</p>}

      {!currentData ? (
        <p>Loading...</p>
      ) : currentData.ticket ? (
        <>
          <p>
            <strong>Opened date:</strong> {currentData.ticket.openedDate}
          </p>
          <p>
            <strong>Customer:</strong> {currentData.ticket.customer.firstName}{" "}
            {currentData.ticket.customer.lastName}
          </p>
          <p>
            <strong>Support agent:</strong> {currentData.ticket.agent.firstName}{" "}
            {currentData.ticket.agent.lastName}
          </p>
          <p>
            <strong>Status:</strong> {currentData.ticket.status}
          </p>

          {currentData.ticket.status === "RESOLVED" ? (
            <form onSubmit={handleSubmit}>
              <label>
                Resolution type
                <input
                  type="text"
                  name="resolutionType"
                  value={form.resolutionType}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Description
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Minutes spent
                <input
                  type="number"
                  name="minutesSpent"
                  value={form.minutesSpent}
                  onChange={handleChange}
                  required
                />
              </label>

              <button type="submit">Add resolution note</button>
            </form>
          ) : (
            <p>Resolution notes are only for RESOLVED tickets</p>
          )}

          <p>
            <Link
              to={`/customers/${currentData.ticket.customer.accountNumber}/resolution-notes`}
            >
              See all the resolution notes of this customer
            </Link>
          </p>
        </>
      ) : null}

      <p>
        <Link to="/tickets">Back to tickets</Link>
      </p>
    </main>
  );
}

export default TicketDetailPage;
