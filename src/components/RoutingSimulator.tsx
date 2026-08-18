import React, { useState } from 'react';
import { Cpu, Play, CheckCircle2, ShieldCheck, Layers, Bot, Zap, Filter } from 'lucide-react';

export const RoutingSimulator: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const steps = [
    {
      title: '1. Multi-Channel Ingestion & PII Sanitization',
      latency: '24ms',
      status: 'Passed',
      description: 'Raw webchat payload received from Sarah Jenkins. PII mask applied: Email (sarah.j@***), Phone (+1 555-***-2831). Entity linked to Master ID CUST-98421.',
      icon: Filter,
    },
    {
      title: '2. Intent & Sentiment Classification Engine',
      latency: '42ms',
      status: 'Passed',
      description: 'DeBERTa model intent: EXPRESS_REPLACEMENT_REQUEST (98.4% confidence). RoBERTa sentiment analyzer score: -0.65 (Frustrated/Urgent). Urgency score computed: 88/100.',
      icon: Cpu,
    },
    {
      title: '3. Hybrid RAG Context & Policy Search',
      latency: '110ms',
      status: 'Passed',
      description: 'Vector search in Qdrant DB queried top-3 policy documents. Retained Policy REF-204 (VIP Gold Instant Replacement) + fetched current stock count for SKU-9921 from Shopify API.',
      icon: Layers,
    },
    {
      title: '4. LLM Synthesis & Guardrail Safety Check',
      latency: '650ms',
      status: 'Passed',
      description: 'Gemini 1.5 Pro generated draft response. NLI Faithfulness validator score: 99.4% (Zero Hallucination). Adversarial injection check: PASSED.',
      icon: Bot,
    },
    {
      title: '5. Dynamic Routing Decision & Action Dispatch',
      latency: '12ms',
      status: 'Routed',
      description: 'Confidence Score = 94.2% (>85% threshold) with High Customer Urgency (88/100) -> Routed to Tier 1 Agent Co-Pilot Workspace with 1-Click Auto-Execution Enabled.',
      icon: Zap,
    },
  ];

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setActiveStep(0);

    let current = 0;
    const interval = setInterval(() => {
      current++;
      if (current < steps.length) {
        setActiveStep(current);
      } else {
        clearInterval(interval);
        setIsSimulating(false);
      }
    }, 900);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Banner */}
      <div className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Cpu style={{ color: 'var(--primary)' }} />
            AI Routing, Classification & Safety Engine Simulator
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Visualize how incoming customer queries are processed in under 850ms through intent classification, sentiment analysis, hybrid RAG, guardrails, and dynamic routing.
          </p>
        </div>

        <button
          onClick={handleRunSimulation}
          disabled={isSimulating}
          className="btn btn-primary"
          style={{ padding: '0.75rem 1.5rem' }}
        >
          <Play size={18} />
          {isSimulating ? 'Processing Pipeline...' : 'Run Interactive Simulation'}
        </button>
      </div>

      {/* Simulator Pipeline Visualizer */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isCurrent = idx === activeStep;
          const isDone = idx < activeStep || (!isSimulating && activeStep === steps.length - 1);

          return (
            <div
              key={idx}
              className="glass-card"
              style={{
                borderColor: isCurrent ? 'var(--primary)' : isDone ? 'rgba(16, 185, 129, 0.4)' : 'var(--border-glass)',
                background: isCurrent ? 'rgba(99, 102, 241, 0.12)' : 'var(--bg-card)',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1.25rem'
              }}
            >
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-md)',
                background: isDone ? 'rgba(16, 185, 129, 0.2)' : isCurrent ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                color: isDone ? '#4ade80' : isCurrent ? 'white' : 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Icon size={24} />
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: isCurrent ? 'white' : isDone ? '#e2e8f0' : 'var(--text-muted)' }}>
                    {step.title}
                  </h3>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--secondary)', fontFamily: 'var(--font-mono)' }}>⚡ Latency: {step.latency}</span>
                    {isDone && <span className="badge badge-success"><CheckCircle2 size={12} /> {step.status}</span>}
                    {isCurrent && <span className="badge badge-info animate-pulse">Executing...</span>}
                  </div>
                </div>

                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Routing Logic Threshold Table */}
      <div className="glass-card">
        <h3 className="card-title">
          <ShieldCheck size={18} style={{ color: 'var(--success)' }} />
          Darwix Safety & Routing Decision Matrix
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#4ade80', textTransform: 'uppercase' }}>Tier 1: Autonomous Auto-Execute</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, margin: '0.4rem 0' }}>Confidence ≥ 85%</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Low financial risk, verified policy match. Automatically executes API webhook and sends channel response.</div>
          </div>

          <div style={{ padding: '1rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#a5b4fc', textTransform: 'uppercase' }}>Tier 2: Agent Co-Pilot (1-Click)</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, margin: '0.4rem 0' }}>Confidence 60% - 84%</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Presents pre-drafted response & Next Best Action to human agent in 1-click approval workspace.</div>
          </div>

          <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#fca5a5', textTransform: 'uppercase' }}>Tier 3: Human Senior Specialist</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, margin: '0.4rem 0' }}>Confidence &lt; 60%</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>High customer frustration or policy ambiguity. Immediately escalates with synthesized AI summary brief.</div>
          </div>
        </div>
      </div>
    </div>
  );
};
