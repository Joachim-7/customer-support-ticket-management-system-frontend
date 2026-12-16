import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { readError } from "../api/api";
import { getAllCustomers } from "../services/customerService";
import { getAllSupportAgents } from "../services/supportAgentService";
import { createTicket } from "../services/ticketService";

function TicketFormPage() {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [supportAgents, setSupportAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    customerId: "",
    agentId: "",
    openedDate: "",
    subject: "",
    priority: "",
  });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    let active = true;

    Promise.all([getAllCustomers(), getAllSupportAgents()])
      .then(([customersResponse, agentsResponse]) => {
        if (active) {
          setCustomers(customersResponse.data);
          setSupportAgents(agentsResponse.data);
          setLoading(false);
        }
      })
      .catch((error) => {
        if (active) {
          setMessage(readError(error));
          setIsError(true);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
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
      openedDate: form.openedDate,
      subject: form.subject,
      priority: form.priority,
      customer: { id: form.customerId },
      agent: { id: form.agentId },
    };

    createTicket(data)
      .then(() => {
        navigate("/tickets");
      })
      .catch((error) => {
        setMessage(readError(error));
        setIsError(true);
      });
  }

  return (
    <main>
      <h2>New Ticket</h2>

      {message && <p className={isError ? "error" : "success"}>{message}</p>}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <label>
            Customer
            <select
              name="customerId"
              value={form.customerId}
              onChange={handleChange}
              required
            >
              <option value="">Select a customer</option>
              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.firstName} {customer.lastName} ({customer.accountNumber})
                </option>
              ))}
            </select>
          </label>

          <label>
            Support agent
            <select
              name="agentId"
              value={form.agentId}
              onChange={handleChange}
              required
            >
              <option value="">Select a support agent</option>
              {supportAgents.map((agent) => (
                <option key={agent.id} value={agent.id}>
                  {agent.firstName} {agent.lastName}
                </option>
              ))}
            </select>
          </label>

          <label>
            Opened date
            <input
              type="date"
              name="openedDate"
              value={form.openedDate}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Subject
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Priority
            <input
              type="text"
              name="priority"
              value={form.priority}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit">Create ticket</button>
        </form>
      )}
    </main>
  );
}

export default TicketFormPage;
