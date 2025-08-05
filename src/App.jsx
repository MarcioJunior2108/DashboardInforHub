import { useState } from "react";
import Sidebar from "./Components/Sidebar";
import MenuButton from "./Components/MenuButton";
import Dashboard from "./Pages/Dashboard";
import "./App.css";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-container">
      <Sidebar isOpen={sidebarOpen} />
      <div className="main-content">
        <MenuButton onClick={() => setSidebarOpen(!sidebarOpen)} />
        <Dashboard />
      </div>
    </div>
  );
}

export default App;
