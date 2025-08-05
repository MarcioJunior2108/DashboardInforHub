// src/components/MenuButton.tsx
import { Menu } from "lucide-react";
import "../Styles/MenuButton.css";

export default function MenuButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="menu-button" onClick={onClick} aria-label="Abrir menu">
      <Menu size={20} />
    </button>
  );
}
