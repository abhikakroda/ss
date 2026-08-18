# Darwix OmniAI - Problem Statement & Submission Package

Welcome to the **Darwix OmniAI** candidate submission repository. This folder contains the complete Product Management (PM) deliverables, architectural AI blueprints, UX journey maps, wireframes, financial business models, and an interactive prototype dashboard application.

---

## 📁 Submission Folder Structure

```
/
├── docs/                                 # Candidate Documentation Folder
│   ├── 01_PRD_Darwix_AI.md               # Product Requirement Document (PRD)
│   ├── 02_AI_Blueprint_and_Architecture.md # AI Blueprint, Data Flow & Safety Plan
│   ├── 03_UX_Wireframes_and_Journey_Maps.md # Journey Maps & UX Wireframe Specs
│   └── 04_Business_Case_and_ROI_Model.md # Market Sizing, TAM/SAM, Financial ROI Model
│
├── src/                                  # Interactive Web Application Source Code
│   ├── components/                        # UI Components
│   │   ├── Navigation.tsx                 # Application Header & Tab Switcher
│   │   ├── UnifiedTimeline.tsx            # Multi-Channel Timeline Feed
│   │   ├── AgentWorkspace.tsx             # AI Co-Pilot & Next Best Action Workspace
│   │   ├── RoutingSimulator.tsx           # Dynamic AI Routing Engine Flow
│   │   ├── RoiCalculator.tsx              # Interactive Financial ROI & Cost Savings Calculator
│   │   └── DocumentViewer.tsx             # Live Candidate Deliverables Document Viewer
│   ├── data/                              # Mock Data & Interactive Scenarios
│   ├── index.css                          # Custom Glassmorphic Dark-Mode CSS Design System
│   └── App.tsx                            # Main Dashboard Application Layout
│
├── README.md                             # Project Overview & Deliverables Summary
├── package.json                          # Dependencies & Build Scripts
└── vite.config.ts                        # Vite Configuration
```

---

## 🎯 Deliverables Summary

### 1. Product Requirement Document (PRD)
- **Problem Context:** Addresses channel isolation across Voice, WhatsApp, Email, Web Chat, and Social DMs leading to customer repetition, slow SLA resolution, and high agent handle times.
- **Target User Personas:** Detailed profiles for End-Customer (Sarah), Support Agent (Alex), CX Director (Marcus), and AI Ops Manager (Priya).
- **User Stories:** Structured functional requirements for customers, agents, and administrators.
- **MVP vs. Future Roadmap:** Feature matrix outlining Phase 1 Launch capabilities vs. Phase 2 & 3 Autonomous scaling.
- **Success Metrics:** North Star Metric (**Omnichannel Resolution Rate >88%**), First Contact Resolution (78%), AHT reduction (-55%), and AI Auto-deflection (48%).

### 2. AI Blueprint & System Architecture
- **Data Flow Diagram:** Mermaid sequence & flow diagrams demonstrating end-to-end data pipeline from multi-channel ingestion to identity resolution, RAG retrieval, and execution.
- **AI Model Usage:** Tiered architecture combining SLMs (DeBERTa, RoBERTa), Embedding models (Text-Embedding-3-Large), Hybrid RAG (Qdrant + BM25), and LLM reasoning engines (Gemini 1.5 Pro / Claude 3.5 Sonnet).
- **Safety & Accuracy Plan:** 4-layer safety framework including PII DLP masking, adversarial guardrails, NLI hallucination verification (<0.1%), and Human-in-the-Loop confidence thresholds.

### 3. Wireframes & Journey Maps
- **Omnichannel Timeline:** Cross-channel identity resolution stitching voice transcripts, WhatsApp media, emails, and web chats into a single master timeline.
- **Agent AI Co-Pilot Workspace:** 3-pane dashboard featuring real-time customer sentiment meters, intent scores, next-best-action triggers, and 1-click AI response drafting.
- **Dynamic Routing & Escalation UX:** Urgency-based routing rules, automated SLA breach alerts, and synthesized AI handoff briefs for human specialists.

### 4. Business Case Document & Financial Model
- **Market Sizing:** TAM ($38.2B), SAM ($11.5B), and SOM ($340M).
- **Operational Cost Savings Model:** Detailed evaluation of 100-agent enterprise team showing **$547,350/month ($6.56M/year)** in operational savings via 45% deflection and 55% AHT reduction.
- **Financial ROI:** **1,116% Annual ROI** with a payback period of **~4.5 days**.

---

## 🚀 How to Run the Interactive Web Dashboard

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the local development server:**
   ```bash
   npm run dev
   ```

3. Open `http://localhost:5173` in your browser to experience the interactive dashboard.
