// src/components/Sidebar.tsx
import { Home, BarChart, Box, ShoppingCart, Users, LineChart, Settings, HelpCircle } from 'lucide-react';
import '../Styles/Sidebar.css';

interface SidebarProps {
  isOpen: boolean;
}

export default function Sidebar({ isOpen }: SidebarProps) {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-top" style={{paddingTop:'50px'}}>
        <h2 className="logo">InfoHub</h2>
        <p className="subtitle">Dashboard de Vendas <br/>Desenvolvido por Márcio Oliveira</p>

        <nav className="menu">
          <ul>
            <li className="active"><Home size={18} /> Visão Geral</li>
            <li><BarChart size={18} /> Analytics</li>
            <li><Box size={18} /> Produtos</li>
            <li><ShoppingCart size={18} /> Vendas</li>
            <li><Users size={18} /> Clientes</li>
            <li><LineChart size={18} /> Marketing</li>
          </ul>
        </nav>  
      </div>

      <div className="sidebar-bottom">
        <ul>
          <li><Settings size={18} /> Configurações</li>
          <li><HelpCircle size={18} /> Ajuda</li>
        </ul>
      </div>
    </aside>
  );
}
