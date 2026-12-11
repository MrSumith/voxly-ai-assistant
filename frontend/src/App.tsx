
import { useState } from "react";
import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./components/dashboard/Dashboard";
import Conversations from "./components/chat/Conversations";
import type { Page } from "./components/layout/Sidebar";

function App() {
  const [activePage, setActivePage] = useState<Page>("dashboard");

  return (
    <MainLayout
      activePage={activePage}
      onNavigate={setActivePage}
    >
      {activePage === "dashboard" ? (
        <Dashboard />
      ) : (
        <Conversations />
      )}
    </MainLayout>
  );
}

export default App;
