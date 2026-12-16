import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { readError } from "../api/api";
import { getCustomersOfSupportAgent } from "../services/customerService";
import { getAllSupportAreas } from "../services/supportAreaService";
import {
  addSupportAreaToAgent,
  changeWorkstation,
  getSupportAgentById,
} from "../services/supportAgentService";
import { getFreeWorkstations } from "../services/workstationService";

function SupportAgentDetailPage() {
  const { id } = useParams();
  const [pageData, setPageData] = useState(null);
  const [message, setMessage] = useState(null);
  const [chosenAreaId, setChosenAreaId] = useState("");
  const [chosenStationNumber, setChosenStationNumber] = useState("");

  const loadData = useCallback((agentId) => {
    getSupportAgentById(agentId)
      .then((response) => {
        const supportAgent = response.data;

        return Promise.all([
          getCustomersOfSupportAgent(agentId),
          getAllSupportAreas(),
          getFreeWorkstations(),
        ]).then(([customersResponse, areasResponse, workstationsResponse]) => {
          setPageData({
            id: agentId,
            supportAgent,
            customers: customersResponse.data,
            supportAreas: areasResponse.data,
            freeWorkstations: workstationsResponse.data,
          });
        });
      })
      .catch((error) => {
        setMessage({ id: agentId, text: readError(error), isError: true });
        setPageData({
          id: agentId,
          supportAgent: null,
          customers: [],
          supportAreas: [],
          freeWorkstations: [],
        });
      });
  }, []);

  useEffect(() => {
    loadData(id);
  }, [id, loadData]);

  const currentData = pageData && pageData.id === id ? pageData : null;

  function addArea() {
    if (!chosenAreaId) {
      return;
    }

    addSupportAreaToAgent(id, chosenAreaId)
      .then((response) => {
        setMessage({ id, text: response.data, isError: false });
        loadData(id);
      })
      .catch((error) => {
        setMessage({ id, text: readError(error), isError: true });
        loadData(id);
      });
  }

  function changeAgentWorkstation() {
    if (!chosenStationNumber) {
      return;
    }

    changeWorkstation(id, Number(chosenStationNumber))
      .then((response) => {
        setMessage({ id, text: response.data, isError: false });
        loadData(id);
      })
      .catch((error) => {
        setMessage({ id, text: readError(error), isError: true });
        loadData(id);
      });
  }

  return (
    <main>
      <h2>Support Agent Details</h2>

      {message && message.id === id && (
        <p className={message.isError ? "error" : "success"}>
          {message.text}
        </p>
      )}

      {!currentData ? (
        <p>Loading...</p>
      ) : (
        currentData.supportAgent && (
          <>
            <p>
              <strong>ID:</strong> {currentData.supportAgent.id}
            </p>
            <p>
              <strong>First name:</strong> {currentData.supportAgent.firstName}
            </p>
            <p>
              <strong>Last name:</strong> {currentData.supportAgent.lastName}
            </p>
            <p>
              <strong>Email:</strong> {currentData.supportAgent.email}
            </p>
            <p>
              <strong>Workstation:</strong>{" "}
              {currentData.supportAgent.workstation
                ? `${currentData.supportAgent.workstation.stationNumber} - ${currentData.supportAgent.workstation.name}`
                : "-"}
            </p>
            <p>
              <strong>Support areas:</strong>{" "}
              {currentData.supportAgent.supportAreas
                .map((area) => area.name)
                .join(", ") || "-"}
            </p>

            <div>
              <select
                value={chosenAreaId}
                onChange={(event) => setChosenAreaId(event.target.value)}
              >
                <option value="">Select a support area</option>
                {currentData.supportAreas.map((area) => (
                  <option key={area.id} value={area.id}>
                    {area.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={addArea}
                disabled={!chosenAreaId}
              >
                Add support area
              </button>
            </div>

            <div>
              <select
                value={chosenStationNumber}
                onChange={(event) =>
                  setChosenStationNumber(event.target.value)
                }
              >
                <option value="">Select a workstation</option>
                {currentData.freeWorkstations.map((workstation) => (
                  <option
                    key={workstation.id}
                    value={workstation.stationNumber}
                  >
                    {workstation.stationNumber} - {workstation.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={changeAgentWorkstation}
                disabled={!chosenStationNumber}
              >
                Change workstation
              </button>
            </div>

            <h3>Customers of this support agent</h3>
            {currentData.customers.length === 0 ? (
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
                  {currentData.customers.map((customer) => (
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
            )}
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
