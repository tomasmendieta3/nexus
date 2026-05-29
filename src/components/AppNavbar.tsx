import {
  Navbar,
  NavbarGroup,
  NavbarHeading,
  NavbarDivider,
  Button,
  Alignment,
  HTMLSelect,
} from "@blueprintjs/core";
import { Section, USUARIOS } from "../data/mockData";

interface AppNavbarProps {
  activeSection: Section;
  onSectionChange: (s: Section) => void;
  activeUser: string;
  onUserChange: (u: string) => void;
}

const NAV_ITEMS: { id: Section; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "produccion", label: "Producción Propia" },
  { id: "reventa", label: "Reventa" },
  { id: "productos", label: "Productos" },
];

export default function AppNavbar({
  activeSection,
  onSectionChange,
  activeUser,
  onUserChange,
}: AppNavbarProps) {
  return (
    <Navbar style={{ background: "#252a31", boxShadow: "0 1px 0 #2d333d" }}>
      <NavbarGroup align={Alignment.LEFT}>
        <NavbarHeading>
          <div className="brand-logo">
            Doña Pupa<span> | </span>
            <span style={{ color: "#8f99a8", fontWeight: 400 }}>Sistema de Costeo</span>
          </div>
        </NavbarHeading>
        <NavbarDivider />
        {NAV_ITEMS.map((item) => (
          <Button
            key={item.id}
            minimal
            active={activeSection === item.id}
            text={item.label}
            onClick={() => onSectionChange(item.id)}
            style={{ marginRight: 2 }}
          />
        ))}
      </NavbarGroup>

      <NavbarGroup align={Alignment.RIGHT}>
        <HTMLSelect
          value={activeUser}
          onChange={(e) => onUserChange(e.target.value)}
          minimal
          options={USUARIOS}
          style={{ marginRight: 8 }}
        />
        <Button
          minimal
          icon="user"
          text={activeUser}
          intent="none"
          style={{ color: "#8f99a8" }}
        />
      </NavbarGroup>
    </Navbar>
  );
}
