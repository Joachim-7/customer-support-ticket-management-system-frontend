import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import { readError } from "../api/api";
import {
  changeTicketStatus,
  deleteTicket,
  getTickets,
  getTicketsByStatus,
} from "../services/ticketService";

const statusColors = {
  OPEN: "orange",
  IN_PROGRESS: "blue",
  RESOLVED: "green",
  WITHDRAWN: "red",
};

function TicketPage() {
  const [tickets, setTickets] = useState([]);
  const [status, setStatus] = useState("All");
  const [loadedStatus, setLoadedStatus] = useState(null);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const loadTickets = useCallback((selectedStatus, isActive, keepMessage = false) => {
    const request =
      selectedStatus === "All"
        ? getTickets()
        : getTicketsByStatus(selectedStatus);

    request
      .then((response) => {
        if (isActive()) {
          setTickets(response.data);
          if (!keepMessage) {
            setMessage("");
            setIsError(false);
          }
          setLoadedStatus(selectedStatus);
        }
      })
      .catch((error) => {
        if (isActive()) {
          setTickets([]);
          setMessage(readError(error));
          setIsError(true);
          setLoadedStatus(selectedStatus);
        }
      });
  }, []);

  useEffect(() => {
    let active = true;
    loadTickets(status, () => active);

    return () => {
      active = false;
    };
  }, [status, loadTickets]);

  function changeStatus(id, newStatus) {
    changeTicketStatus(id, newStatus)
      .then((response) => {
        setMessage(response.data);
        setIsError(false);
        loadTickets(status, () => true, true);
      })
      .catch((error) => {
        setMessage(readError(error));
        setIsError(true);
      });
  }

  function removeTicket(id) {
    if (!window.confirm("Delete this ticket?")) {
      return;
    }

    deleteTicket(id)
      .then((response) => {
        setMessage(response.data);
        setIsError(false);
        loadTickets(status, () => true, true);
      })
      .catch((error) => {
        setMessage(readError(error));
        setIsError(true);
      });
  }

  return (
    <main>
      <h2>Tickets</h2>

      <p>
        <Link to="/tickets/new">+ New ticket</Link>
      </p>

      <select value={status} onChange={(event) => setStatus(event.target.value)}>
        <option value="All">All</option>
        <option value="OPEN">OPEN</option>
        <option value="IN_PROGRESS">IN_PROGRESS</option>
        <option value="RESOLVED">RESOLVED</option>
        <option value="WITHDRAWN">WITHDRAWN</option>
      </select>

      {message && <p className={isError ? "error" : "success"}>{message}</p>}

      {loadedStatus !== status ? (
        <p>Loading...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>openedDate</th>
              <th>Customer</th>
              <th>Support agent</th>
              <th>Subject</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket.id}>
                <td>
                  <Link to={"/tickets/" + ticket.id}>{ticket.openedDate}</Link>
                </td>
                <td>{ticket.customer.firstName}</td>
                <td>{ticket.agent.firstName}</td>
                <td>{ticket.subject}</td>
                <td>{ticket.priority}</td>
                <td style={{ color: statusColors[ticket.status] }}>
                  {ticket.status}
                </td>
                <td>
                  {ticket.status === "OPEN" && (
                    <>
                      <button
                        type="button"
                        onClick={() => changeStatus(ticket.id, "IN_PROGRESS")}
                      >
                        IN_PROGRESS
                      </button>
                      <button
                        type="button"
                        onClick={() => changeStatus(ticket.id, "WITHDRAWN")}
                      >
                        WITHDRAWN
                      </button>
                    </>
                  )}
                  {ticket.status === "IN_PROGRESS" && (
                    <>
                      <button
                        type="button"
                        onClick={() => changeStatus(ticket.id, "RESOLVED")}
                      >
                        RESOLVED
                      </button>
                      <button
                        type="button"
                        onClick={() => changeStatus(ticket.id, "WITHDRAWN")}
                      >
                        WITHDRAWN
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => removeTicket(ticket.id)}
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

export default TicketPage;
