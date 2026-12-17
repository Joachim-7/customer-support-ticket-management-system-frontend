import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import SupportAreaPage from "./pages/SupportAreaPage";
import WorkstationPage from "./pages/WorkstationPage";
import CustomerPage from "./pages/CustomerPage";
import SupportAgentPage from "./pages/SupportAgentPage";
import SupportAgentDetailPage from "./pages/SupportAgentDetailPage";
import TicketPage from "./pages/TicketPage";
import TicketFormPage from "./pages/TicketFormPage";
import TicketDetailPage from "./pages/TicketDetailPage";
import CustomerHistoryPage from "./pages/CustomerHistoryPage";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="/support-areas" element={<SupportAreaPage />} />
        <Route path="/workstations" element={<WorkstationPage />} />
        <Route path="/customers" element={<CustomerPage />} />
        <Route
          path="/customers/:accountNumber/resolution-notes"
          element={<CustomerHistoryPage />}
        />
        <Route path="/support-agents" element={<SupportAgentPage />} />
        <Route path="/support-agents/:id" element={<SupportAgentDetailPage />} />
        <Route path="/tickets/new" element={<TicketFormPage />} />
        <Route path="/tickets" element={<TicketPage />} />
        <Route path="/tickets/:id" element={<TicketDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
