import React, { useState } from 'react';
import { FileText, Cpu, Layout, TrendingUp, CheckCircle, Copy } from 'lucide-react';

export const DocumentViewer: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<string>('prd');
  const [copied, setCopied] = useState<boolean>(false);

  const docTabs = [
    { id: 'prd', title: '1. Product Requirement Document (PRD)', icon: FileText },
    { id: 'blueprint', title: '2. AI Blueprint & Data Flow', icon: Cpu },
    { id: 'wireframes', title: '3. Wireframes & Journey Maps', icon: Layout },
    { id: 'business', title: '4. Business Case & ROI Model', icon: TrendingUp },
  ];

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Document Selector Tabs */}
      <div className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {docTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = selectedDoc === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedDoc(tab.id)}
                className={`btn ${isActive ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '0.85rem' }}
              >
                <Icon size={16} />
                {tab.title}
              </button>
            );
          })}
        </div>

        <button onClick={handleCopy} className="btn btn-secondary" style={{ fontSize: '0.78rem' }}>
          {copied ? <CheckCircle size={14} style={{ color: 'var(--success)' }} /> : <Copy size={14} />}
          {copied ? 'Copied File Path!' : 'Copy Doc Reference'}
        </button>
      </div>

      {/* Rendered Document Content Pane */}
      <div className="glass-card" style={{ minHeight: '600px', lineHeight: 1.7, fontSize: '0.92rem' }}>
        {selectedDoc === 'prd' && (
          <div>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1rem' }}>
              Product Requirement Document (PRD): Darwix OmniAI
            </h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              File path: <code style={{ color: 'var(--secondary)' }}>docs/01_PRD_Darwix_AI.md</code>
            </p>
            <hr style={{ border: 'none', borderTop: '1px solid var(--border-glass)', margin: '1rem 0' }} />

            <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginTop: '1.5rem', marginBottom: '0.5rem' }}>1. Problem Context</h3>
            <p>
              Customers today interact across Voice, WhatsApp, Email, Web Chat, and Social Media. Siloed channels force customer repetition, slow issue resolution, and high handle times for agents.
            </p>

            <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginTop: '1.5rem', marginBottom: '0.5rem' }}>2. Target User Personas</h3>
            <ul>
              <li><strong>Sarah (End-Customer):</strong> Expects zero-friction, cross-channel support without repeating information.</li>
              <li><strong>Alex (Support Agent):</strong> Needs AI Co-Pilot to draft responses and execute 1-click actions.</li>
              <li><strong>Marcus (CX Director):</strong> Seeks 35% reduction in AHT and 45% automated deflection.</li>
              <li><strong>Priya (AI & Knowledge Ops Manager):</strong> Enforces strict confidence thresholds and guardrails.</li>
            </ul>

            <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginTop: '1.5rem', marginBottom: '0.5rem' }}>3. Key Success Metrics</h3>
            <ul>
              <li><strong>North Star Metric:</strong> Omnichannel Resolution Rate (ORR) &gt; 88%</li>
              <li><strong>First Contact Resolution (FCR):</strong> 78% (Up from 52%)</li>
              <li><strong>Average Handle Time (AHT):</strong> 3.8 mins (-55%)</li>
              <li><strong>AI Deflection Rate:</strong> 48% autonomous resolution</li>
            </ul>
          </div>
        )}

        {selectedDoc === 'blueprint' && (
          <div>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1rem' }}>
              AI Blueprint & System Architecture
            </h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              File path: <code style={{ color: 'var(--secondary)' }}>docs/02_AI_Blueprint_and_Architecture.md</code>
            </p>
            <hr style={{ border: 'none', borderTop: '1px solid var(--border-glass)', margin: '1rem 0' }} />

            <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginTop: '1.5rem', marginBottom: '0.5rem' }}>1. End-to-End Multi-Model Architecture</h3>
            <p>
              Combines lightweight Classification SLMs (DeBERTa, RoBERTa) for fast intent/sentiment scoring (&lt;45ms) with dense vector embeddings (Text-Embedding-3-Large), Qdrant Hybrid RAG search, and LLMs (Gemini 1.5 Pro / Claude 3.5 Sonnet) for contextual response synthesis.
            </p>

            <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginTop: '1.5rem', marginBottom: '0.5rem' }}>2. Safety & Accuracy Plan</h3>
            <ul>
              <li><strong>Layer 1 (PII DLP Masking):</strong> Sanitizes SSNs, credit cards, passwords prior to model payload.</li>
              <li><strong>Layer 2 (Adversarial Guardrails):</strong> Rejects prompt injection attacks under 20ms.</li>
              <li><strong>Layer 3 (NLI Faithfulness Check):</strong> Validates claims against source policy (&lt;0.1% hallucination rate).</li>
              <li><strong>Layer 4 (Confidence Routing):</strong> Auto-execute (&ge;85%), Agent Co-Pilot (60-84%), Human Specialist (&lt;60%).</li>
            </ul>
          </div>
        )}

        {selectedDoc === 'wireframes' && (
          <div>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1rem' }}>
              Wireframes & Journey Maps Specification
            </h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              File path: <code style={{ color: 'var(--secondary)' }}>docs/03_UX_Wireframes_and_Journey_Maps.md</code>
            </p>
            <hr style={{ border: 'none', borderTop: '1px solid var(--border-glass)', margin: '1rem 0' }} />

            <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginTop: '1.5rem', marginBottom: '0.5rem' }}>1. Unified Customer Timeline</h3>
            <p>
              Chronological master timeline stitching WhatsApp image uploads, email receipts, voice call transcript summaries, and active Web Chat sessions under a single Master Customer ID (CUST-98421).
            </p>

            <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginTop: '1.5rem', marginBottom: '0.5rem' }}>2. Agent 3-Pane Co-Pilot Workspace</h3>
            <p>
              Integrated workspace featuring priority ticket queues, active conversation stream, real-time sentiment gauges, pre-drafted AI responses, and 1-click execution triggers.
            </p>
          </div>
        )}

        {selectedDoc === 'business' && (
          <div>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1rem' }}>
              Business Case Document & Financial Model
            </h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              File path: <code style={{ color: 'var(--secondary)' }}>docs/04_Business_Case_and_ROI_Model.md</code>
            </p>
            <hr style={{ border: 'none', borderTop: '1px solid var(--border-glass)', margin: '1rem 0' }} />

            <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginTop: '1.5rem', marginBottom: '0.5rem' }}>1. Market Sizing</h3>
            <ul>
              <li><strong>TAM:</strong> $38.2 Billion Global CXM & CCaaS Market</li>
              <li><strong>SAM:</strong> $11.5 Billion Mid-Market & Enterprise North America & Europe</li>
              <li><strong>SOM:</strong> $340 Million 3-Year Capture Target</li>
            </ul>

            <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginTop: '1.5rem', marginBottom: '0.5rem' }}>2. 100-Agent Enterprise Financial Impact</h3>
            <ul>
              <li><strong>Monthly Cost Savings:</strong> $547,350 / month ($6.56M / year)</li>
              <li><strong>Annual ROI:</strong> 1,116% Return on Investment</li>
              <li><strong>Payback Period:</strong> ~4.5 Days</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
