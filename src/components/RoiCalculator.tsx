import React, { useState } from 'react';
import { Calculator } from 'lucide-react';

export const RoiCalculator: React.FC = () => {
  const [agentsCount, setAgentsCount] = useState<number>(100);
  const [ticketVolume, setTicketVolume] = useState<number>(150000);
  const [handleTimeMins, setHandleTimeMins] = useState<number>(8.5);
  const [deflectionRate, setDeflectionRate] = useState<number>(45);

  // Financial Modeling Formulas
  const agentHourlyRate = 35; // $35 / hour loaded cost
  const ticketCostBaseline = (handleTimeMins / 60) * agentHourlyRate; // ~$4.96 per ticket

  // Post-Darwix Metrics
  const deflectedTickets = ticketVolume * (deflectionRate / 100);
  const humanTickets = ticketVolume - deflectedTickets;

  const newHandleTimeMins = handleTimeMins * 0.45; // 55% reduction in AHT
  const costPerHumanTicket = (newHandleTimeMins / 60) * agentHourlyRate;

  // Monthly Savings
  const deflectionSavingsMonthly = deflectedTickets * (ticketCostBaseline - 0.20);
  const ahtSavingsMonthly = humanTickets * (ticketCostBaseline - costPerHumanTicket);
  const totalMonthlySavings = deflectionSavingsMonthly + ahtSavingsMonthly;
  const annualSavings = totalMonthlySavings * 12;

  // Darwix Platform Cost ($45k/mo for 100 agents tier)
  const darwixAnnualCost = (agentsCount / 100) * 540000;
  const netAnnualGain = annualSavings - darwixAnnualCost;
  const roiPercentage = Math.round((netAnnualGain / darwixAnnualCost) * 100);
  const paybackDays = Math.max(1, Math.round((75000 / (totalMonthlySavings / 30))));

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Banner */}
      <div className="glass-card">
        <h2 style={{ fontSize: '1.3rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Calculator style={{ color: 'var(--primary)' }} />
          Interactive Business Case & ROI Financial Calculator
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
          Adjust operational parameters to simulate real-time cost savings, handle time reductions, and ROI metrics for enterprise customer support teams.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Sliders Input Panel */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h3 className="card-title">⚙️ Enterprise Operational Inputs</h3>

          {/* Slider 1: Support Agents */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.88rem' }}>
              <span>Support Team Size:</span>
              <strong style={{ color: 'var(--primary)' }}>{agentsCount} Full-Time Agents</strong>
            </div>
            <input
              type="range"
              min="10"
              max="500"
              step="10"
              value={agentsCount}
              onChange={(e) => setAgentsCount(Number(e.target.value))}
              className="slider-input"
            />
          </div>

          {/* Slider 2: Monthly Ticket Volume */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.88rem' }}>
              <span>Monthly Inbound Tickets:</span>
              <strong style={{ color: 'var(--secondary)' }}>{ticketVolume.toLocaleString()} Tickets / mo</strong>
            </div>
            <input
              type="range"
              min="10000"
              max="500000"
              step="10000"
              value={ticketVolume}
              onChange={(e) => setTicketVolume(Number(e.target.value))}
              className="slider-input"
            />
          </div>

          {/* Slider 3: Baseline AHT */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.88rem' }}>
              <span>Baseline Average Handle Time (AHT):</span>
              <strong style={{ color: 'var(--warning)' }}>{handleTimeMins} Minutes</strong>
            </div>
            <input
              type="range"
              min="3"
              max="20"
              step="0.5"
              value={handleTimeMins}
              onChange={(e) => setHandleTimeMins(Number(e.target.value))}
              className="slider-input"
            />
          </div>

          {/* Slider 4: AI Deflection Rate */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.88rem' }}>
              <span>Target AI Autonomous Deflection Rate:</span>
              <strong style={{ color: 'var(--success)' }}>{deflectionRate}% Auto-Resolved</strong>
            </div>
            <input
              type="range"
              min="10"
              max="70"
              step="5"
              value={deflectionRate}
              onChange={(e) => setDeflectionRate(Number(e.target.value))}
              className="slider-input"
            />
          </div>
        </div>

        {/* Financial ROI Output Display Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {/* Card 1: Annual Savings */}
          <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(6, 182, 212, 0.1))', borderColor: 'rgba(16, 185, 129, 0.4)' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Projected Annual Cost Savings</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#4ade80', margin: '0.3rem 0' }}>
              ${(annualSavings / 1000000).toFixed(2)}M / yr
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              ${Math.round(totalMonthlySavings).toLocaleString()} saved per month
            </div>
          </div>

          {/* Card 2: ROI % */}
          <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(168, 85, 247, 0.1))', borderColor: 'var(--border-glow)' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Projected Annual ROI</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#a5b4fc', margin: '0.3rem 0' }}>
              {roiPercentage}% ROI
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Net Gain: ${(netAnnualGain / 1000000).toFixed(2)}M annually
            </div>
          </div>

          {/* Card 3: Payback Period */}
          <div className="glass-card">
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Implementation Payback Period</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'white', margin: '0.3rem 0' }}>
              {paybackDays} Days
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Fully paid off in less than a week
            </div>
          </div>

          {/* Card 4: AHT Impact */}
          <div className="glass-card">
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>New Average Handle Time</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--secondary)', margin: '0.3rem 0' }}>
              {newHandleTimeMins.toFixed(1)} Mins
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Reduced from {handleTimeMins} mins (-55%)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
