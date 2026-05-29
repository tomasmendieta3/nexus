import { useState } from "react";
import { Classes } from "@blueprintjs/core";
import AppNavbar from "./components/AppNavbar";
import DashboardSection from "./sections/DashboardSection";
import ProduccionSection from "./sections/ProduccionSection";
import ReventaSection from "./sections/ReventaSection";
import ProductosSection from "./sections/ProductosSection";
import { Section, USUARIOS } from "./data/mockData";

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>("dashboard");
  const [activeUser, setActiveUser] = useState(USUARIOS[0]);

  const renderSection = () => {
    switch (activeSection) {
      case "dashboard":   return <DashboardSection />;
      case "produccion":  return <ProduccionSection />;
      case "reventa":     return <ReventaSection />;
      case "productos":   return <ProductosSection />;
    }
  };

  return (
    <div className={`app-layout ${Classes.DARK}`}>
      <AppNavbar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        activeUser={activeUser}
        onUserChange={setActiveUser}
      />
      <div className="app-content">
        {renderSection()}
      </div>
    </div>
  );
}
