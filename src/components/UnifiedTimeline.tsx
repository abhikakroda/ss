import React, { useState } from 'react';
import { MOCK_TIMELINE_EVENTS, CURRENT_CUSTOMER } from '../data/mockData';
import type { TimelineEvent } from '../data/mockData';
import { MessageSquare, Phone, Mail, Globe, Filter, AlertTriangle, CheckCircle, ShieldCheck, UserCheck } from 'lucide-react';

export const UnifiedTimeline: React.FC = () => {
  const [filterChannel, setFilterChannel] = useState<string>('all');
  const [events] = useState<TimelineEvent[]>(MOCK_TIMELINE_EVENTS);

  const filteredEvents = events.filter((evt) => {
    if (filterChannel === 'all') return true;
    return evt.channel === filterChannel;
  });

  const getChannelBadge = (channel: string) => {
    switch (channel) {
      case 'whatsapp':
        return <span className="channel-pill channel-whatsapp"><MessageSquare size={12} /> WhatsApp</span>;
      case 'voice':
        return <span className="channel-pill channel-voice"><Phone size={12} /> Voice Call</span>;
      case 'email':
        return <span className="channel-pill channel-email"><Mail size={12} /> Email</span>;
      case 'webchat':
        return <span className="channel-pill channel-webchat"><Globe size={12} /> Web Chat</span>;
      default:
        return null;
    }
  };

  const getSentimentBadge = (label: string, score: number) => {
    if (score < -0.5) {
      return <span className="badge badge-danger"><AlertTriangle size={12} /> {label} ({score})</span>;
    } else if (score < 0) {
      return <span className="badge badge-warning"><AlertTriangle size={12} /> {label} ({score})</span>;
    } else {
      return <span className="badge badge-success"><CheckCircle size={12} /> {label} (+{score})</span>;
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Customer Master Header Profile */}
      <div className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <img
            src={CURRENT_CUSTOMER.avatar}
            alt={CURRENT_CUSTOMER.name}
            style={{ width: '64px', height: '64px', borderRadius: '50%', border: '2px solid var(--primary)' }}
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{CURRENT_CUSTOMER.name}</h2>
              <span className="badge badge-info"><ShieldCheck size={12} /> {CURRENT_CUSTOMER.tier}</span>
              <span className="badge badge-success"><UserCheck size={12} /> Master ID: {CURRENT_CUSTOMER.id}</span>
            </div>
            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <span>📧 {CURRENT_CUSTOMER.email}</span>
              <span>📞 {CURRENT_CUSTOMER.phone}</span>
              <span>LTV: <strong style={{ color: 'var(--text-main)' }}>{CURRENT_CUSTOMER.lifetimeValue}</strong></span>
              <span>NPS: <strong style={{ color: 'var(--success)' }}>{CURRENT_CUSTOMER.npsScore}/10</strong></span>
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Identified Channels</div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.35rem' }}>
            {getChannelBadge('whatsapp')}
            {getChannelBadge('email')}
            {getChannelBadge('voice')}
            {getChannelBadge('webchat')}
          </div>
        </div>
      </div>

      {/* Filter Control Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <MessageSquare style={{ color: 'var(--primary)' }} size={20} />
          Unified Omnichannel Timeline (Cross-Channel Stitched History)
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Filter size={16} style={{ color: 'var(--text-muted)' }} />
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Filter Channel:</span>
          {['all', 'whatsapp', 'voice', 'email', 'webchat'].map((chan) => (
            <button
              key={chan}
              onClick={() => setFilterChannel(chan)}
              className={`btn ${filterChannel === chan ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem', textTransform: 'capitalize' }}
            >
              {chan}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Stream Feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}>
        <div style={{
          position: 'absolute',
          left: '28px',
          top: '20px',
          bottom: '20px',
          width: '2px',
          background: 'linear-gradient(to bottom, var(--primary), var(--secondary), rgba(255,255,255,0.05))',
          zIndex: 0
        }} />

        {filteredEvents.map((evt) => (
          <div
            key={evt.id}
            className="glass-card"
            style={{
              marginLeft: '3rem',
              position: 'relative',
              borderColor: evt.resolved ? 'var(--border-glass)' : 'var(--primary-glow)',
              background: evt.resolved ? 'var(--bg-card)' : 'rgba(99, 102, 241, 0.08)'
            }}
          >
            {/* Timeline Dot Indicator */}
            <div style={{
              position: 'absolute',
              left: '-3.1rem',
              top: '1.5rem',
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              background: evt.resolved ? 'var(--secondary)' : 'var(--primary)',
              border: '3px solid var(--bg-dark)',
              boxShadow: '0 0 10px var(--primary-glow)',
              zIndex: 1
            }} />

            {/* Event Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                {getChannelBadge(evt.channel)}
                <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>{evt.sender}</span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{evt.timestamp}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {evt.intent && (
                  <span style={{
                    fontSize: '0.72rem',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '4px',
                    background: 'rgba(255,255,255,0.06)',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--secondary)'
                  }}>
                    Intent: {evt.intent}
                  </span>
                )}
                {getSentimentBadge(evt.sentimentLabel, evt.sentimentScore)}
              </div>
            </div>

            {/* Message Body */}
            <div style={{
              fontSize: '0.95rem',
              lineHeight: 1.6,
              color: '#e2e8f0',
              whiteSpace: 'pre-wrap',
              background: 'rgba(0,0,0,0.2)',
              padding: '0.85rem 1rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid rgba(255,255,255,0.03)'
            }}>
              {evt.content}
            </div>

            {/* Optional Media Attachment / Audio Transcript */}
            {evt.mediaUrl && (
              <div style={{ marginTop: '0.75rem' }}>
                <img
                  src={evt.mediaUrl}
                  alt="Attachment proof"
                  style={{ maxWidth: '280px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)' }}
                />
              </div>
            )}

            {evt.audioDuration && (
              <div style={{
                marginTop: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.5rem 0.85rem',
                background: 'rgba(168, 85, 247, 0.1)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(168, 85, 247, 0.2)'
              }}>
                <Phone size={16} style={{ color: 'var(--accent-purple)' }} />
                <span style={{ fontSize: '0.82rem', color: '#e9d5ff' }}>Voice Call Transcript Recorded ({evt.audioDuration})</span>
              </div>
            )}

            {/* Next Best Action Suggestion callout */}
            {evt.aiActionSuggested && (
              <div style={{
                marginTop: '0.75rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.75rem 1rem',
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.18), rgba(6, 182, 212, 0.15))',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-glow)'
              }}>
                <div>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 700, color: '#a5b4fc' }}>⚡ AI Next Best Action Trigger</div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'white', marginTop: '0.1rem' }}>{evt.aiActionSuggested}</div>
                </div>
                <span className="badge badge-warning">High Urgency SLA (88/100)</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
