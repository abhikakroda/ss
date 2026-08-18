import React from 'react';
import { Layers, MessageSquare, Bot, Cpu, Calculator, FileText } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'timeline', label: 'Omnichannel Timeline', icon: MessageSquare },
    { id: 'workspace', label: 'Agent AI Co-Pilot', icon: Bot },
    { id: 'simulator', label: 'AI Routing & Safety Engine', icon: Cpu },
    { id: 'calculator', label: 'Interactive ROI Model', icon: Calculator },
    { id: 'docs', label: 'PRD & Candidate Specs', icon: FileText },
  ];

  return (
    <header className="navbar">
      <div className="brand-logo">
        <div className="brand-icon">
          <Layers size={22} />
        </div>
        <div>
          <div className="brand-title">Darwix OmniAI</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Enterprise CX Orchestration Platform</div>
        </div>
        <span className="brand-badge">⚡ Live V1.0 Platform</span>
      </div>

      <nav className="nav-tabs">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`nav-tab ${isActive ? 'active' : ''}`}
            >
              <Icon size={16} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
};
