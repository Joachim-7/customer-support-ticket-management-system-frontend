import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import SupportAreaPage from "./pages/SupportAreaPage";
import WorkstationPage from "./pages/WorkstationPage";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="/support-areas" element={<SupportAreaPage />} />
        <Route path="/workstations" element={<WorkstationPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
