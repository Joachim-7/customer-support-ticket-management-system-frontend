import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { readError } from "../api/api";
import { getCustomersOfSupportAgent } from "../services/customerService";
import { getSupportAgentById } from "../services/supportAgentService";

function SupportAgentDetailPage() {
  const { id } = useParams();
  const [result, setResult] = useState(null);

  useEffect(() => {
    let active = true;

    getSupportAgentById(id)
      .then((response) => {
        const supportAgent = response.data;

        return getCustomersOfSupportAgent(id)
          .then((customersResponse) => {
            if (active) {
              setResult({
                id,
                supportAgent,
                customers: customersResponse.data,
                message: "",
                isError: false,
              });
            }
          })
          .catch((error) => {
            if (active) {
              setResult({
                id,
                supportAgent,
                customers: null,
                message: readError(error),
                isError: true,
              });
            }
          });
      })
      .catch((error) => {
        if (active) {
          setResult({
            id,
            supportAgent: null,
            customers: [],
            message: readError(error),
            isError: true,
          });
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  const currentResult = result && result.id === id ? result : null;

  return (
    <main>
      <h2>Support Agent Details</h2>

      {currentResult && currentResult.message && (
        <p className={currentResult.isError ? "error" : "success"}>
          {currentResult.message}
        </p>
      )}

      {!currentResult ? (
        <p>Loading...</p>
      ) : (
        currentResult.supportAgent && (
          <>
            <p>
              <strong>ID:</strong> {currentResult.supportAgent.id}
            </p>
            <p>
              <strong>First name:</strong> {currentResult.supportAgent.firstName}
            </p>
            <p>
              <strong>Last name:</strong> {currentResult.supportAgent.lastName}
            </p>
            <p>
              <strong>Email:</strong> {currentResult.supportAgent.email}
            </p>
            <p>
              <strong>Workstation:</strong>{" "}
              {currentResult.supportAgent.workstation
                ? `${currentResult.supportAgent.workstation.stationNumber} - ${currentResult.supportAgent.workstation.name}`
                : "-"}
            </p>
            <p>
              <strong>Support areas:</strong>{" "}
              {currentResult.supportAgent.supportAreas
                .map((area) => area.name)
                .join(", ") || "-"}
            </p>

            <h3>Customers of this support agent</h3>
            {currentResult.customers &&
              (currentResult.customers.length === 0 ? (
                <p>No customers found</p>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>First name</th>
                      <th>Last name</th>
                      <th>Account number</th>
                      <th>Email</th>
                      <th>Phone</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentResult.customers.map((customer) => (
                      <tr key={customer.id}>
                        <td>{customer.firstName}</td>
                        <td>{customer.lastName}</td>
                        <td>{customer.accountNumber}</td>
                        <td>{customer.email}</td>
                        <td>{customer.phone}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ))}
          </>
        )
      )}

      <p>
        <Link to="/support-agents">Back to support agents</Link>
      </p>
    </main>
  );
}

export default SupportAgentDetailPage;
