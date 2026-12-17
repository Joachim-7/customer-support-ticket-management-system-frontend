import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import { readError } from "../api/api";
import {
  changeTicketStatus,
  deleteTicket,
  getTickets,
  getTicketsBetween,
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
  const [filterMode, setFilterMode] = useState("status");
  const [dateForm, setDateForm] = useState({ start: "", end: "" });
  const [dateRange, setDateRange] = useState(null);
  const [loadedFilter, setLoadedFilter] = useState(null);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const filterKey =
    filterMode === "dates"
      ? `dates:${dateRange ? dateRange.start : ""}:${
          dateRange ? dateRange.end : ""
        }:${status}`
      : `status:${status}`;
  const currentFilter = {
    mode: filterMode,
    status,
    start: dateRange && dateRange.start,
    end: dateRange && dateRange.end,
  };

  const loadTickets = useCallback(
    (filter, isActive, keepMessage = false) => {
      const request =
        filter.mode === "dates"
          ? getTicketsBetween(filter.start, filter.end)
          : filter.status === "All"
            ? getTickets()
            : getTicketsByStatus(filter.status);

      request
        .then((response) => {
          if (isActive()) {
            setTickets(response.data);
            if (!keepMessage) {
              setMessage("");
              setIsError(false);
            }
            setLoadedFilter(filter.key);
          }
        })
        .catch((error) => {
          if (isActive()) {
            setTickets([]);
            setMessage(readError(error));
            setIsError(true);
            setLoadedFilter(filter.key);
          }
        });
    },
    [],
  );

  useEffect(() => {
    let active = true;
    loadTickets(
      {
        mode: filterMode,
        status,
        start: dateRange && dateRange.start,
        end: dateRange && dateRange.end,
        key: filterKey,
      },
      () => active,
    );

    return () => {
      active = false;
    };
  }, [dateRange, filterKey, filterMode, loadTickets, status]);

  function handleDateChange(event) {
    setDateForm({
      ...dateForm,
      [event.target.name]: event.target.value,
    });
  }

  function searchByDate(event) {
    event.preventDefault();
    setDateRange(dateForm);
    setFilterMode("dates");
  }

  function changeStatus(id, newStatus) {
    changeTicketStatus(id, newStatus)
      .then((response) => {
        setMessage(response.data);
        setIsError(false);
        loadTickets({ ...currentFilter, key: filterKey }, () => true, true);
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
        loadTickets({ ...currentFilter, key: filterKey }, () => true, true);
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

      <form onSubmit={searchByDate}>
        <label>
          From
          <input
            type="date"
            name="start"
            value={dateForm.start}
            onChange={handleDateChange}
          />
        </label>
        <label>
          To
          <input
            type="date"
            name="end"
            value={dateForm.end}
            onChange={handleDateChange}
          />
        </label>
        <button type="submit">Show</button>
      </form>

      {message && <p className={isError ? "error" : "success"}>{message}</p>}

      {loadedFilter !== filterKey ? (
        <p>Loading...</p>
      ) : isError ? null : tickets.filter(
          (ticket) => status === "All" || ticket.status === status,
        ).length === 0 ? (
        <p>No ticket found</p>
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
            {tickets
              .filter((ticket) => status === "All" || ticket.status === status)
              .map((ticket) => (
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
