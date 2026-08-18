# AI Blueprint & System Architecture: Darwix OmniAI

**Document Version:** 1.0  
**Author:** AI Systems Architecture Team, Darwix AI  

---

## 1. End-to-End System Data Flow Diagram

```mermaid
flowchart TD
    subgraph MultiChannelInputs["1. Omnichannel Ingestion Layer"]
        A1["Voice Call (SIP/STT)"]
        A2["WhatsApp Business API"]
        A3["Email (IMAP/Webhook)"]
        A4["Web & Mobile Chat"]
        A5["Social Media (X/IG DMs)"]
    end

    subgraph PreProcessingLayer["2. Ingestion & Identity Resolution"]
        B1["Unified Ingestion Gateway"]
        B2["PII Redactor & Sanitizer"]
        B3["Identity Graph Resolver"]
        B4["Customer History Vectorizer"]
    end

    subgraph IntelligenceEngine["3. Multi-Model AI Engine"]
        C1["Intent Classifier (SLM)"]
        C2["Sentiment & Urgency Analyzer"]
        C3["Hybrid RAG Engine (Vector DB + SQL)"]
        C4["LLM Co-Pilot & Draft Generator"]
    end

    subgraph DecisionSafetyLayer["4. Decision, Safety & Routing"]
        D1{"Confidence & Safety Guardrails"}
        D2["High Confidence (>85%)\nAuto-Execution Engine"]
        D3["Medium Confidence (60-85%)\nAgent Co-Pilot Workspace"]
        D4["Low Confidence (<60%) / High Urgency\nSenior Human Specialist Routing"]
    end

    subgraph ActionExecution["5. Execution & Feedback Loop"]
        E1["API Webhook Actions\n(Stripe / Shopify / CRM / Zendesk)"]
        E2["Omnichannel Response Dispatcher"]
        E3["RLHF & Continuous Self-Learning System"]
    end

    MultiChannelInputs --> B1
    B1 --> B2
    B2 --> B3
    B3 --> B4
    B4 --> IntelligenceEngine
    
    C1 --> C4
    C2 --> C4
    C3 --> C4
    
    C4 --> D1
    D1 -- "Confidence > 85%" --> D2
    D1 -- "Confidence 60-85%" --> D3
    D1 -- "Confidence < 60%" --> D4

    D2 --> E1
    D2 --> E2
    D3 --> E2
    D4 --> E2
    
    E1 --> E3
    E2 --> E3
```

---

## 2. Comprehensive AI Model Usage & Architecture Breakdown

Darwix OmniAI utilizes a **Multi-Model Tiered Architecture** combining small fast classification models (SLMs) for low latency routing with large reasoning LLMs and dense RAG vector search for accurate contextual generation.

```
+-----------------------------------------------------------------------------------+
|                            Ingested Message & History                             |
+-----------------------------------------------------------------------------------+
                                          |
     +------------------------------------+-----------------------------------+
     |                                    |                                   |
     v                                    v                                   v
[Classifier SLM]                 [Sentiment SLM]                   [Embedding Model]
(DistilBERT / Llama-3-8B)      (RoBERTa Sentiment)              (Text-Embedding-3-Large)
   - Category / Intent              - Frustration (0-1.0)             - Dense Vector Representation
   - Sub-intent extraction          - Urgency Score (0-100)            - Cross-Channel Context Match
     |                                    |                                   |
     +------------------------------------+-----------------------------------+
                                          |
                                          v
                              +-----------------------+
                              | Hybrid RAG Retrieval  |
                              |  - Qdrant Vector DB   |
                              |  - Enterprise Postgres|
                              +-----------------------+
                                          |
                                          v
                              +-----------------------+
                              | Contextual LLM Engine |
                              | (Gemini 1.5 Pro /     |
                              |  Claude 3.5 Sonnet)   |
                              +-----------------------+
```

### Detailed AI Model Component Matrix

| Model Tier | Model Architecture / Stack | Primary Responsibilities | Target Latency | Accuracy / Performance SLA |
| :--- | :--- | :--- | :--- | :--- |
| **Intent Classifier** | Fine-tuned DeBERTa-v3-large / Llama-3.2-3B | Categorizes incoming customer query into 120+ intent hierarchies (e.g., `BILLING.REFUND_REQUEST`, `TECH.LOGIN_ERROR`). | **< 45 ms** | > 96.4% F1-Score |
| **Sentiment & Urgency Engine** | RoBERTa-large + Gradient Boosted Risk Tree | Analyzes tone, keywords, past interaction velocity, and VIP status to assign Sentiment Score (-1.0 to +1.0) & Urgency Index (0-100). | **< 30 ms** | > 94.2% Sentiment Accuracy |
| **Identity & Context Embeddings** | OpenAI `text-embedding-3-large` (3584 dims) | Converts omnichannel conversation snippets into dense vectors for real-time semantic deduplication and timeline clustering. | **< 60 ms** | Reciprocal Rank @ 5: 0.92 |
| **Hybrid RAG Engine** | Qdrant Vector Store + BM25 Lexical Re-ranking | Fetches top-5 relevant policy snippets, knowledge base articles, order status APIs, and historical resolution logs. | **< 120 ms** | Precision@3: 98.1% |
| **Primary Generative LLM** | Gemini 1.5 Pro / Claude 3.5 Sonnet | Synthesizes response draft, incorporates customer brand tone, personalizes context, and formats output tailored to destination channel. | **< 800 ms** | Faithfulness: 99.4% |
| **Dynamic Routing Engine** | Custom Constraint Satisfaction Solver | Computes optimal assignment matrix based on agent skills, current workload, channel preferences, and customer urgency. | **< 15 ms** | 100% Deterministic Routing |

---

## 3. Hybrid RAG Architecture & Context Personalization

### 3.1 Context Window Composition Strategy
When generating a response or action recommendation, Darwix AI constructs a dynamically structured prompt payload:

```json
{
  "system_instructions": "You are Darwix OmniAI Co-Pilot. Adhere strictly to verified context. Do not invent policies. Output JSON containing thought process, proposed action, and channel-tailored response.",
  "customer_profile": {
    "master_id": "CUST-98421",
    "name": "Sarah Jenkins",
    "tier": "VIP Gold",
    "lifetime_value": "$4,250",
    "recent_nps": 9
  },
  "omnichannel_history_summary": [
    "2026-08-18 14:10 [WhatsApp]: User reported damaged package #ORD-9921.",
    "2026-08-18 15:30 [Email]: Sent automated photo upload link.",
    "2026-08-18 18:45 [Voice Call Transcript]: User spoke with IVR. Frustration detected."
  ],
  "retrieved_policy_snippets": [
    "Policy REF-204: VIP Gold customers are eligible for immediate instant replacement without returning damaged items under $150."
  ],
  "current_message": {
    "channel": "WebChat",
    "text": "Hey, I submitted the photo 2 hours ago. Any update on package ORD-9921?",
    "sentiment_score": -0.65,
    "urgency_score": 88
  }
}
```

---

## 4. Safety, Alignment & Accuracy Plan

To ensure enterprise-grade reliability and zero hallucination risks, Darwix OmniAI implements a **4-Layered Safety & Quality Assurance Architecture**:

```
 [Raw Customer Input]
          │
          ▼
┌───────────────────────────────────┐
│ Layer 1: PII Masking & Redaction  │ ➔ Sanitizes SSN, Credit Cards, Passwords, Phone Numbers
└───────────────────────────────────┘
          │
          ▼
┌───────────────────────────────────┐
│ Layer 2: Adversarial Guardrails   │ ➔ Detects prompt injections, jailbreaks, toxic speech
└───────────────────────────────────┘
          │
          ▼
┌───────────────────────────────────┐
│ Layer 3: RAG Faithfulness Validator│ ➔ Cross-checks LLM response against retrieved source facts
└───────────────────────────────────┘
          │
          ▼
┌───────────────────────────────────┐
│ Layer 4: Confidence Score Router  │ ➔ Directs output to Auto-Execute, Agent Approve, or Escalation
└───────────────────────────────────┘
          │
          ▼
 [Dispatched Response / Action]
```

### 4.1 Safety Mechanisms Breakdown

1. **PII Masking & DLP (Data Loss Prevention):**
   - Automated regex + NER (Named Entity Recognition) models sanitize sensitive customer data (SSN, credit card numbers, passwords) *before* sending payloads to external LLM endpoints.
   - Re-populates tokens locally prior to sending final channel output.

2. **Adversarial & Jailbreak Guardrails (NeMo Guardrails / Llama Guard):**
   - Prevents prompt injection attacks trying to trick the bot into issuing unauthorized refunds or overriding price policies.
   - Evaluates input safety in under 20ms.

3. **Hallucination & Faithfulness Verification Engine:**
   - Every generated response runs through a secondary NLI (Natural Language Inference) validation check:
     $$\text{Faithfulness Score} = \frac{\text{Supported Claims in Generated Text}}{\text{Total Claims in Generated Text}}$$
   - If Faithfulness Score is $< 0.95$, the response is rejected and routed to a human agent.

4. **Human-In-The-Loop (HITL) Governance Thresholds:**
   - **Confidence Score $\ge 85\%$ & Low-Risk Category:** Automatically executed or sent to customer.
   - **Confidence Score $60\% - 84\%$ OR Medium-Risk Category:** Presented to Support Agent as a 1-click pre-drafted answer in the AI Co-Pilot workspace.
   - **Confidence Score $< 60\%$ OR Frustration $> 0.8$ OR High Financial Value:** Immediately routed to Senior Human Specialist with highlighted summary and recommended escalation path.

5. **Auditing, Compliance & Replayability:**
   - Full immutable log stored in audit tables containing: raw input, sanitized input, RAG vector IDs retrieved, LLM prompt token log, model output, guardrail flags, confidence scores, and agent action overrides for continuous RLHF (Reinforcement Learning from Human Feedback).
