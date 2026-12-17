import { useEffect, useState } from "react";
import { readError } from "../api/api";
import { getAllCustomers } from "../services/customerService";
import { getAllSupportAgents } from "../services/supportAgentService";
import { getFreeWorkstations } from "../services/workstationService";
import { getTicketStatsByStatus } from "../services/ticketService";

function HomePage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    Promise.all([
      getAllCustomers(),
      getAllSupportAgents(),
      getFreeWorkstations(),
      getTicketStatsByStatus(),
    ])
      .then(
        ([
          customersResponse,
          agentsResponse,
          workstationsResponse,
          ticketsResponse,
        ]) => {
          if (active) {
            setStats({
              customers: customersResponse.data.length,
              supportAgents: agentsResponse.data.length,
              freeWorkstations: workstationsResponse.data.length,
              ticketsByStatus: ticketsResponse.data,
            });
            setLoading(false);
          }
        },
      )
      .catch((error) => {
        if (active) {
          setMessage(readError(error));
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main>
      <h2>Welcome</h2>
      <p>Customer Support Ticket Management System tracks the problems that customers report, the tickets that support agents handle and the resolution notes that close them.</p>

      {message && <p className="error">{message}</p>}

      {loading ? (
        <p>Loading...</p>
      ) : stats ? (
        <>
          <p>Customers: {stats.customers}</p>
          <p>Support agents: {stats.supportAgents}</p>
          <p>Free workstations: {stats.freeWorkstations}</p>
          <h3>Tickets by status</h3>
          {stats.ticketsByStatus.map(([status, count]) => (
            <p key={status}>
              {status}: {count}
            </p>
          ))}
        </>
      ) : null}
    </main>
  );
}

export default HomePage;
