import React, { useState } from 'react';
import { CURRENT_CUSTOMER, INITIAL_AI_CO_PILOT_DRAFT } from '../data/mockData';
import { Bot, Send, CheckCircle2, Sparkles, User, RefreshCw, Zap, BookOpen, AlertCircle } from 'lucide-react';

export const AgentWorkspace: React.FC = () => {
  const [draftResponse, setDraftResponse] = useState<string>(INITIAL_AI_CO_PILOT_DRAFT.suggestedResponse);
  const [isSending, setIsSending] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const handleApproveAndSend = () => {
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSuccess(true);
    }, 1000);
  };

  const handleRegenerateDraft = () => {
    setDraftResponse(`Hi Sarah! 

I've verified your VIP Gold profile and package details for ORD-9921. I can confirm a brand new replacement unit has been queued for overnight courier dispatch, arriving by Thursday 11:00 AM before your travel. 

You can track order #ORD-9990 directly via WhatsApp updates. Let me know if you need anything else!`);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '280px 1fr 340px', gap: '1.25rem', minHeight: 'calc(100vh - 160px)' }}>
      {/* PANE 1: Ticket Queue & Priority Inbox */}
      <div className="glass-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <AlertCircle size={16} style={{ color: 'var(--danger)' }} />
          Escalation Queues
        </div>

        {/* Ticket Item 1 (Selected Active) */}
        <div style={{
          padding: '0.85rem',
          borderRadius: 'var(--radius-md)',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(6, 182, 212, 0.15))',
          border: '1px solid var(--border-glow)',
          cursor: 'pointer'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
            <span style={{ fontWeight: 700, fontSize: '0.88rem', color: 'white' }}>Sarah Jenkins</span>
            <span className="badge badge-danger" style={{ fontSize: '0.7rem' }}>88 Urgency</span>
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            WebChat: Damaged Package #ORD-9921
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem', fontSize: '0.72rem', color: 'var(--secondary)' }}>
            <span>VIP Gold</span>
            <span>SLA: 8m left</span>
          </div>
        </div>

        {/* Ticket Item 2 */}
        <div style={{
          padding: '0.85rem',
          borderRadius: 'var(--radius-md)',
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid var(--border-glass)',
          opacity: 0.7
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
            <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>Johnathan Davis</span>
            <span className="badge badge-warning" style={{ fontSize: '0.7rem' }}>62 Urgency</span>
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Email: Billing Invoice Question</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '0.4rem' }}>Standard | SLA: 45m left</div>
        </div>

        {/* Ticket Item 3 */}
        <div style={{
          padding: '0.85rem',
          borderRadius: 'var(--radius-md)',
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid var(--border-glass)',
          opacity: 0.7
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
            <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>Tech Corp Enterprise</span>
            <span className="badge badge-info" style={{ fontSize: '0.7rem' }}>34 Urgency</span>
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>WhatsApp: Account License Renewal</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '0.4rem' }}>Enterprise | SLA: 2h left</div>
        </div>
      </div>

      {/* PANE 2: Active Chat Conversation & AI Pre-Drafted Response */}
      <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {/* Customer Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <img src={CURRENT_CUSTOMER.avatar} alt="Sarah" style={{ width: '42px', height: '42px', borderRadius: '50%' }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>Sarah Jenkins</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Active Web Chat Session • Stitched from WhatsApp & Voice</div>
            </div>
          </div>
          <span className="badge badge-danger">High Frustration (-0.65)</span>
        </div>

        {/* Conversation Stream */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.85rem', overflowY: 'auto', paddingRight: '0.5rem' }}>
          <div style={{ alignSelf: 'flex-start', maxWidth: '80%', background: 'rgba(255,255,255,0.06)', padding: '0.85rem 1rem', borderRadius: '16px 16px 16px 4px', fontSize: '0.9rem', lineHeight: 1.5 }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--secondary)', marginBottom: '0.2rem' }}>WhatsApp Transcript (14:10 PM)</div>
            "My package #ORD-9921 arrived damaged! The screen on the monitor is completely shattered inside the shipping box."
          </div>

          <div style={{ alignSelf: 'flex-start', maxWidth: '80%', background: 'rgba(255,255,255,0.06)', padding: '0.85rem 1rem', borderRadius: '16px 16px 16px 4px', fontSize: '0.9rem', lineHeight: 1.5 }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--accent-purple)', marginBottom: '0.2rem' }}>Voice IVR Transcript (18:45 PM)</div>
            "Called checking delivery before Friday travel deadline."
          </div>

          <div style={{ alignSelf: 'flex-start', maxWidth: '80%', background: 'rgba(6, 182, 212, 0.15)', border: '1px solid rgba(6, 182, 212, 0.3)', padding: '0.85rem 1rem', borderRadius: '16px 16px 16px 4px', fontSize: '0.9rem', lineHeight: 1.5 }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--secondary)', marginBottom: '0.2rem' }}>Web Chat (Just Now)</div>
            "Hey, I am on the site now. Can I get an expedited exchange instead of waiting for a refund check?"
          </div>
        </div>

        {/* AI Co-Pilot Response Generator Box */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(18, 26, 44, 0.95), rgba(26, 38, 64, 0.95))',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-glow)',
          padding: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.85rem', color: 'var(--primary)' }}>
              <Bot size={18} />
              Darwix AI Co-Pilot Generated Response Draft
            </div>
            <button
              onClick={handleRegenerateDraft}
              className="btn btn-secondary"
              style={{ padding: '0.25rem 0.6rem', fontSize: '0.75rem' }}
            >
              <RefreshCw size={12} /> Regenerate Tone
            </button>
          </div>

          <textarea
            value={draftResponse}
            onChange={(e) => setDraftResponse(e.target.value)}
            rows={5}
            style={{
              width: '100%',
              background: 'rgba(9, 13, 22, 0.8)',
              border: '1px solid var(--border-glass)',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--text-main)',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.88rem',
              padding: '0.75rem',
              outline: 'none',
              resize: 'vertical'
            }}
          />

          {isSuccess ? (
            <div style={{
              background: 'rgba(16, 185, 129, 0.2)',
              color: '#4ade80',
              padding: '0.75rem',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem'
            }}>
              <CheckCircle2 size={18} /> Response Dispatched & Replacement Order #ORD-9990 Triggered via Shopify API!
            </div>
          ) : (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                ⚡ Auto-executes replacement order on approval
              </span>
              <button
                onClick={handleApproveAndSend}
                disabled={isSending}
                className="btn btn-primary"
              >
                {isSending ? <RefreshCw size={16} className="animate-spin" /> : <Send size={16} />}
                <span>Approve & Execute (1-Click)</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* PANE 3: AI Co-Pilot Insights, NBA & Guardrails */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {/* Next Best Action Card */}
        <div className="glass-card" style={{ borderColor: 'var(--border-glow)' }}>
          <div className="card-title" style={{ color: 'var(--secondary)' }}>
            <Zap size={18} />
            Next Best Action (NBA)
          </div>
          <div style={{
            background: 'rgba(6, 182, 212, 0.12)',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            padding: '0.85rem',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.88rem',
            fontWeight: 700,
            color: 'white',
            marginBottom: '0.75rem'
          }}>
            {INITIAL_AI_CO_PILOT_DRAFT.nextBestAction}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            Triggering this action approves zero-cost replacement under VIP policy and updates logistics partner via Webhook.
          </div>
        </div>

        {/* AI Metrics & Guardrails Card */}
        <div className="glass-card">
          <div className="card-title">
            <Sparkles size={18} style={{ color: 'var(--primary)' }} />
            AI Confidence & Safety
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.25rem' }}>
                <span>LLM Confidence Score:</span>
                <strong style={{ color: 'var(--success)' }}>{INITIAL_AI_CO_PILOT_DRAFT.confidenceScore}%</strong>
              </div>
              <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px' }}>
                <div style={{ width: `${INITIAL_AI_CO_PILOT_DRAFT.confidenceScore}%`, height: '100%', background: 'linear-gradient(to right, var(--primary), var(--success))', borderRadius: '3px' }} />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: '#6ee7b7' }}>
              <CheckCircle2 size={14} /> {INITIAL_AI_CO_PILOT_DRAFT.guardrailStatus}
            </div>

            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-glass)', paddingTop: '0.65rem' }}>
              <div style={{ fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <BookOpen size={14} style={{ color: 'var(--secondary)' }} />
                RAG Knowledge Base Source:
              </div>
              {INITIAL_AI_CO_PILOT_DRAFT.primaryPolicyUsed}
            </div>
          </div>
        </div>

        {/* Customer Context Summary */}
        <div className="glass-card">
          <div className="card-title">
            <User size={18} style={{ color: 'var(--accent-purple)' }} />
            Customer Intelligence
          </div>
          <div style={{ fontSize: '0.82rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Customer Tier:</span>
              <strong>{CURRENT_CUSTOMER.tier}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Lifetime Orders:</span>
              <strong>{CURRENT_CUSTOMER.totalOrders} Orders</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Lifetime Spend:</span>
              <strong style={{ color: 'var(--success)' }}>{CURRENT_CUSTOMER.lifetimeValue}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
